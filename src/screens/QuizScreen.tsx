import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  Alert, 
  ScrollView, 
  Vibration, 
  Modal, 
  ImageBackground, 
  StatusBar,
  Animated,
  Easing
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from '../../firebaseConfig'; 
import { doc, setDoc, collection, getDocs, query, orderBy, getDoc } from 'firebase/firestore';
import { Trophy, RefreshCw, Medal, Crown, Award, Star, User, Filter, Flame, Clock } from 'lucide-react-native';
import { QUIZ_POOL, Question } from '../data/quizData';

// --- CONSTANTES ---
const SHOT_CLOCK_TIME = 24; 
const ON_FIRE_TIME_LIMIT = 60; 
const GAME_BACKGROUND = "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop"; 

const LEVELS = [
    { min: 0, title: "ASPIRANTE", color: "#94a3b8", icon: User },
    { min: 5, title: "ÁRBITRO PROVINCIAL", color: "#60a5fa", icon: Award },
    { min: 15, title: "ÁRBITRO NACIONAL", color: "#c084fc", icon: Star },
    { min: 30, title: "ÁRBITRO FIBA", color: "#fb923c", icon: Medal },
    { min: 50, title: "LEYENDA", color: "#facc15", icon: Crown },
];

export default function QuizScreen({ navigation }: any) {
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
    const [availablePool, setAvailablePool] = useState<Question[]>([...QUIZ_POOL]);
    const [loading, setLoading] = useState(true);
    
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [timeLeft, setTimeLeft] = useState(SHOT_CLOCK_TIME);
    const [timeExpired, setTimeExpired] = useState(false);
    const [gameFinished, setGameFinished] = useState(false);
    
    const [streak, setStreak] = useState(0); 
    const [currentAciertos, setCurrentAciertos] = useState(0); 
    const [currentPoints, setCurrentPoints] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    
    const [onFireMode, setOnFireMode] = useState(false);
    const [onFireTimeLeft, setOnFireTimeLeft] = useState(0);

    // ANIMACIONES
    const fireAnim = useRef(new Animated.Value(0)).current; 
    const rankingGlowAnim = useRef(new Animated.Value(0)).current; 

    const [comodin5050, setComodin5050] = useState(1);
    const [comodinRebote, setComodinRebote] = useState(1);
    const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);

    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const [leaderboardData, setLeaderboardData] = useState<any[]>([]);
    const [loadingLeaderboard, setLoadingLeaderboard] = useState(false);

    const shotClockRef = useRef<NodeJS.Timeout | null>(null);
    const fireTimerRef = useRef<NodeJS.Timeout | null>(null);

    const currentLevel = LEVELS.reduce((prev, curr) => (currentPoints >= curr.min * 10 ? curr : prev), LEVELS[0]);

    useEffect(() => {
        loadUserData();
        startNewGame();
        return () => { stopShotClock(); stopFireTimer(); };
    }, []);

    // EFECTO ON FIRE ESPECTACULAR
    useEffect(() => {
        if (onFireMode) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(fireAnim, { toValue: 1, duration: 800, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
                    Animated.timing(fireAnim, { toValue: 0.2, duration: 800, easing: Easing.inOut(Easing.sin), useNativeDriver: false })
                ])
            ).start();
        } else { fireAnim.setValue(0); }
    }, [onFireMode]);

    // BRILLO RANKING SI HAY NUEVO RÉCORD (Se mantiene lógica de brillo)
    useEffect(() => {
        if (currentPoints > bestScore && bestScore > 0) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(rankingGlowAnim, { toValue: 1, duration: 500, useNativeDriver: false }),
                    Animated.timing(rankingGlowAnim, { toValue: 0, duration: 500, useNativeDriver: false })
                ])
            ).start();
        } else { rankingGlowAnim.setValue(0); }
    }, [currentPoints, bestScore]);

    useEffect(() => {
        if (loading || selectedOption !== null || timeExpired || gameFinished) return;
        shotClockRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) { handleTimeOut(); return 0; }
                return prev - 1;
            });
        }, 1000);
        return () => stopShotClock();
    }, [loading, selectedOption, timeExpired, gameFinished, currentQuestion]);

    useEffect(() => {
        if (onFireMode && onFireTimeLeft > 0) {
            fireTimerRef.current = setInterval(() => {
                setOnFireTimeLeft(prev => {
                    if (prev <= 1) { setOnFireMode(false); return 0; }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => stopFireTimer();
    }, [onFireMode, onFireTimeLeft]);

    const stopShotClock = () => { if (shotClockRef.current) clearInterval(shotClockRef.current); };
    const stopFireTimer = () => { if (fireTimerRef.current) clearInterval(fireTimerRef.current); };

    const loadUserData = async () => {
        const user = auth.currentUser;
        if (user) {
            const userRef = doc(db, "leaderboard", user.uid);
            const snap = await getDoc(userRef);
            if (snap.exists()) setBestScore(snap.data().score || 0);
        }
    };

    const startNewGame = () => {
        setLoading(true);
        setAvailablePool([...QUIZ_POOL]);
        setCurrentPoints(0);
        setCurrentAciertos(0);
        setStreak(0);
        setOnFireMode(false);
        setComodin5050(1);
        setComodinRebote(1);
        setGameFinished(false);
        pickNextQuestion([...QUIZ_POOL]);
        setLoading(false);
    };

    const pickNextQuestion = (pool: Question[]) => {
        const workingPool = pool.length === 0 ? [...QUIZ_POOL] : pool;
        const randomIndex = Math.floor(Math.random() * workingPool.length);
        setCurrentQuestion(workingPool[randomIndex]);
        setAvailablePool(workingPool.filter((_, i) => i !== randomIndex));
        resetQuestionState();
    };

    const resetQuestionState = () => {
        setTimeLeft(SHOT_CLOCK_TIME);
        setTimeExpired(false);
        setSelectedOption(null);
        setIsCorrect(null);
        setEliminatedOptions([]);
    };

    const handleTimeOut = () => {
        stopShotClock();
        setTimeExpired(true);
        Vibration.vibrate(800);
        setTimeout(() => finishGame(), 1000);
    };

    const handleAnswer = (index: number) => {
        if (selectedOption !== null || timeExpired) return;
        stopShotClock();
        setSelectedOption(index);
        const correct = index === currentQuestion?.correctIndex;
        setIsCorrect(correct);

        if (correct) {
            Vibration.vibrate([10, 10]);
            const newStreak = streak + 1;
            const pointsToAdd = (onFireMode && newStreak > 5) ? 20 : 10;
            setCurrentPoints(prev => prev + pointsToAdd);
            setStreak(newStreak);
            setCurrentAciertos(prev => prev + 1);

            if (newStreak % 5 === 0) setComodinRebote(p => p + 1);
            if (newStreak % 10 === 0) setComodin5050(p => p + 1);

            if (newStreak === 5) {
                setOnFireMode(true);
                setOnFireTimeLeft(ON_FIRE_TIME_LIMIT);
                Vibration.vibrate([100, 50, 100]);
            }
        } else {
            setStreak(0);
            setOnFireMode(false);
            Vibration.vibrate(400);
            setTimeout(() => finishGame(), 1500);
        }
    };

    const use5050 = () => {
        if (comodin5050 <= 0 || selectedOption !== null || !currentQuestion) return;
        setComodin5050(p => p - 1);
        const wrongIndices = currentQuestion.options
            .map((_, i) => i)
            .filter(i => i !== currentQuestion.correctIndex);
        const shuffled = wrongIndices.sort(() => 0.5 - Math.random());
        setEliminatedOptions(shuffled.slice(0, 2));
    };

    const usePlus14 = () => {
        if (comodinRebote <= 0 || selectedOption !== null) return;
        setComodinRebote(p => p - 1);
        setTimeLeft(prev => prev + 14);
        Vibration.vibrate(50);
    };

    const finishGame = async () => {
        setGameFinished(true);
        stopShotClock();
        stopFireTimer();
        const user = auth.currentUser;
        if (user && currentPoints > bestScore) {
            try {
                await setDoc(doc(db, "leaderboard", user.uid), {
                    email: user.email,
                    score: currentPoints,
                    timestamp: Date.now()
                }, { merge: true });
                setBestScore(currentPoints);
            } catch (e) { console.error(e); }
        }
    };

    const fetchLeaderboard = async () => {
        setLoadingLeaderboard(true);
        setShowLeaderboard(true);
        try {
            const q = query(collection(db, "leaderboard"), orderBy("score", "desc"));
            const snap = await getDocs(q);
            setLeaderboardData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        } catch (error) { console.error(error); }
        setLoadingLeaderboard(false);
    };

    const fireGlow = fireAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(0,0,0,0.85)', 'rgba(80, 10, 0, 0.95)']
    });

    // Interpolación para el Brillo del Ranking (Cambia de Azul a Oro cuando brilla)
    const rankBtnColor = rankingGlowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['#2563eb', '#fbbf24'] 
    });

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#fbbf24" /></View>;

    return (
        <ImageBackground source={{ uri: GAME_BACKGROUND }} style={styles.backgroundImage} resizeMode="cover">
            <Animated.View style={[styles.overlay, { backgroundColor: fireGlow }]}>
                {onFireMode && (
                    <Animated.View style={[styles.fireBorder, { opacity: fireAnim }]} pointerEvents="none" />
                )}

                <StatusBar barStyle="light-content" />
                
                {gameFinished ? (
                    <View style={styles.center}>
                        <View style={styles.resultCard}>
                            <Trophy size={60} color="#fbbf24" style={{ marginBottom: 10 }} />
                            <Text style={styles.finalTitle}>¡BUZZER BEATER!</Text>
                            <Text style={styles.finalScore}>{currentPoints} PTS</Text>
                            <Text style={styles.finalSub}>Tu récord: {bestScore} PTS</Text>
                            <TouchableOpacity style={styles.btnRestart} onPress={startNewGame}>
                                <Text style={styles.btnRestartText}>NUEVO PARTIDO</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <Text style={styles.btnHomeText}>SALIR</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        <View style={[styles.shotClockContainer, onFireMode && styles.shotClockOnFire]}>
                            <View style={styles.ledScreen}>
                                <Text style={[styles.ledText, onFireMode && { color: '#ff8c00' }]}>
                                    {timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                                </Text>
                            </View>
                            <Text style={styles.shotClockLabel}>SHOT CLOCK</Text>
                        </View>

                        <View style={styles.headerStats}>
                            <Animated.View style={{ transform: [{ scale: rankingGlowAnim.interpolate({inputRange:[0,1], outputRange:[1,1.1]}) }] }}>
                                <TouchableOpacity onPress={fetchLeaderboard} style={[styles.rankingBadge, { backgroundColor: rankBtnColor }]}>
                                    <Trophy size={14} color="#fff" />
                                    <Text style={styles.rankingBadgeText}>RANKING</Text>
                                </TouchableOpacity>
                            </Animated.View>
                            {onFireMode && (
                                <View style={styles.fireTimerBadge}>
                                    <Flame size={14} color="#fff" />
                                    <Text style={styles.fireTimerText}>{onFireTimeLeft}s</Text>
                                </View>
                            )}
                            <View style={styles.pointsBadge}>
                                <Text style={styles.pointsBadgeText}>{currentPoints} PTS</Text>
                            </View>
                        </View>

                        <View style={styles.toolsBar}>
                            <Animated.View style={[styles.streakBadge, onFireMode && { backgroundColor: '#ef4444' }]}>
                                <Flame size={14} color={onFireMode ? "#fff" : "#fbbf24"} />
                                <Text style={[styles.streakText, onFireMode && { color: '#fff', fontWeight: '900' }]}> 
                                    {onFireMode ? "¡ON FIRE!" : `RACHA: ${streak}`}
                                </Text>
                            </Animated.View>
                            <View style={styles.powerups}>
                                <TouchableOpacity onPress={use5050} disabled={comodin5050 <= 0} style={[styles.powerBtn, comodin5050 <= 0 && styles.disabledBtn]}>
                                    <Text style={styles.powerText}>50/50 ({comodin5050})</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={usePlus14} disabled={comodinRebote <= 0} style={[styles.powerBtn, comodinRebote <= 0 && styles.disabledBtn]}>
                                    <Text style={styles.powerText}>+14s ({comodinRebote})</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={[styles.questionCard, onFireMode && { borderLeftWidth: 5, borderLeftColor: '#ff4500' }]}>
                            <Text style={styles.questionText}>{currentQuestion?.text}</Text>
                        </View>

                        <View style={styles.optionsContainer}>
                        {currentQuestion?.options.map((opt, index) => {
                            const isSelected = selectedOption === index;
                            const isRealCorrect = index === currentQuestion.correctIndex;
                            const showResult = selectedOption !== null || timeExpired;
                            const isEliminated = eliminatedOptions.includes(index);

                            let btnStyle: any = styles.optionBtn;
                            if (isEliminated) btnStyle = [styles.optionBtn, { opacity: 0 }];
                            else if (showResult) {
                                if (isRealCorrect) btnStyle = [styles.optionBtn, styles.optionCorrect];
                                else if (isSelected) btnStyle = [styles.optionBtn, styles.optionWrong];
                                else btnStyle = [styles.optionBtn, styles.optionDimmed];
                            } else if (isSelected) btnStyle = [styles.optionBtn, styles.optionSelected];

                            return (
                                <TouchableOpacity 
                                    key={index} 
                                    style={btnStyle} 
                                    onPress={() => handleAnswer(index)}
                                    disabled={showResult || isEliminated}
                                >
                                    <Text style={styles.optionText}>{opt}</Text>
                                </TouchableOpacity>
                            );
                        })}
                        </View>

                        {selectedOption !== null && !gameFinished && (
                            <TouchableOpacity style={styles.nextBtn} onPress={() => pickNextQuestion(availablePool)}>
                                <Text style={styles.nextBtnText}>SIGUIENTE JUGADA</Text>
                                <RefreshCw size={18} color="#000" />
                            </TouchableOpacity>
                        )}
                    </ScrollView>
                )}

                <Modal visible={showLeaderboard} animationType="slide" transparent={true}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>RANKING</Text>
                            {loadingLeaderboard ? <ActivityIndicator color="#fbbf24" /> : (
                                <ScrollView>
                                    {leaderboardData.map((item, index) => (
                                        <View key={index} style={styles.leaderRow}>
                                            <Text style={styles.rankNum}>{index + 1}</Text>
                                            <View style={{flex: 1, marginLeft: 10}}>
                                                <Text style={styles.leaderEmail}>{item.email?.split('@')[0]}</Text>
                                            </View>
                                            <Text style={styles.scoreVal}>{item.score} PTS</Text>
                                        </View>
                                    ))}
                                </ScrollView>
                            )}
                            <TouchableOpacity style={styles.btnClose} onPress={() => setShowLeaderboard(false)}>
                                <Text style={styles.btnCloseText}>CERRAR</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </Animated.View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    backgroundImage: { flex: 1, width: '100%', height: '100%' },
    overlay: { flex: 1 },
    fireBorder: { ...StyleSheet.absoluteFillObject, borderWidth: 10, borderColor: '#ff4500', zIndex: 100 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { padding: 20, paddingTop: 40 },
    shotClockContainer: { alignSelf: 'center', backgroundColor: '#111', padding: 5, borderRadius: 10, borderWidth: 3, borderColor: '#333', marginBottom: 20, width: 140, alignItems: 'center' },
    shotClockOnFire: { borderColor: '#ff4500', shadowColor: '#ff4500', shadowRadius: 15, shadowOpacity: 1 },
    ledScreen: { backgroundColor: '#000', width: '100%', paddingVertical: 10, borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
    ledText: { color: '#ff0000', fontSize: 60, fontWeight: '900', fontFamily: 'monospace' },
    shotClockLabel: { color: '#fbbf24', fontSize: 10, fontWeight: 'bold', letterSpacing: 2 },
    headerStats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    rankingBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 5 },
    rankingBadgeText: { color: '#fff', fontWeight: 'bold', fontSize: 11 },
    pointsBadge: { backgroundColor: '#1e293b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: '#fbbf24' },
    pointsBadgeText: { color: '#fbbf24', fontWeight: 'bold' },
    fireTimerBadge: { backgroundColor: '#ef4444', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 15, flexDirection: 'row', alignItems: 'center', gap: 5 },
    fireTimerText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
    toolsBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    streakBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(251, 191, 36, 0.1)', padding: 8, borderRadius: 10 },
    streakText: { color: '#fbbf24', fontWeight: 'bold', fontSize: 12 },
    powerups: { flexDirection: 'row', gap: 10 },
    powerBtn: { backgroundColor: '#4f46e5', padding: 10, borderRadius: 10 },
    disabledBtn: { opacity: 0.3 },
    powerText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
    questionCard: { backgroundColor: '#fff', padding: 25, borderRadius: 20, marginBottom: 20 },
    questionText: { color: '#0f172a', fontSize: 17, fontWeight: 'bold', lineHeight: 24 },
    optionsContainer: { gap: 10 },
    optionBtn: { backgroundColor: 'rgba(30, 41, 59, 0.8)', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#334155' },
    optionSelected: { borderColor: '#fbbf24' },
    optionCorrect: { backgroundColor: '#16a34a', borderColor: '#22c55e' },
    optionWrong: { backgroundColor: '#dc2626', borderColor: '#ef4444' },
    optionDimmed: { opacity: 0.3 },
    optionText: { color: '#fff', fontSize: 15, fontWeight: '500' },
    nextBtn: { backgroundColor: '#fbbf24', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 18, borderRadius: 15, marginTop: 20, gap: 10 },
    nextBtnText: { color: '#000', fontWeight: 'bold', fontSize: 15 },
    resultCard: { backgroundColor: '#0f172a', padding: 30, borderRadius: 25, alignItems: 'center', width: '90%', borderWidth: 2, borderColor: '#fbbf24' },
    finalTitle: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 10 },
    finalScore: { color: '#fbbf24', fontSize: 50, fontWeight: '900' },
    finalSub: { color: '#94a3b8', fontSize: 13, marginBottom: 25 },
    btnRestart: { backgroundColor: '#fbbf24', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 30, marginBottom: 15 },
    btnRestartText: { color: '#000', fontWeight: 'bold' },
    btnHomeText: { color: '#94a3b8', fontWeight: 'bold', fontSize: 12 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', padding: 20 },
    modalContent: { backgroundColor: '#1e293b', borderRadius: 20, padding: 20, maxHeight: '80%' },
    modalTitle: { color: '#fbbf24', fontSize: 18, fontWeight: '900', textAlign: 'center', marginBottom: 20 },
    leaderRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#334155' },
    rankNum: { color: '#fbbf24', fontSize: 16, fontWeight: 'bold', width: 25 },
    leaderEmail: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
    scoreVal: { color: '#fbbf24', fontSize: 16, fontWeight: 'bold' },
    btnClose: { backgroundColor: '#fbbf24', padding: 15, borderRadius: 15, marginTop: 20, alignItems: 'center' },
    btnCloseText: { color: '#000', fontWeight: 'bold' }
});