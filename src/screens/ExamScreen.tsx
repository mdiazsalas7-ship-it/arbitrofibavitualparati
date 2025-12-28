import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator, StatusBar, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QUESTION_BANK, ExamQuestion } from '../data/examData';
import { Timer, CheckCircle, XCircle, Award, ArrowRight, RefreshCcw, FileCheck, AlertTriangle, Eye, Lock } from 'lucide-react-native';

const QUESTIONS_PER_EXAM = 15; // Reducido a 15 para pruebas rápidas (Súbelo a 30 en producción)
const MIN_SCORE_PERCENT = 80; 
const EXAM_DURATION = 40 * 60; 
const MAX_ATTEMPTS = 2; // 🔥 LÍMITE DE VIDAS

export default function ExamScreen({ navigation }: any) {
  const [status, setStatus] = useState<'loading' | 'intro' | 'active' | 'finished' | 'locked'>('loading');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [showReview, setShowReview] = useState(false); // Modo revisión

  // 1. Cargar Intentos al Iniciar
  useEffect(() => {
    checkAttempts();
    // Bloquear botón atrás hardware
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (status === 'active') {
        Alert.alert("¡Atención!", "Si sales ahora, el examen contará como fallido.", [
          { text: "Quedarme", style: "cancel" },
          { text: "Salir y Perder Intento", onPress: () => finishExam([], true) }
        ]);
        return true;
      }
      return false;
    });
    return () => backHandler.remove();
  }, [status]);

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'active' && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && status === 'active') {
      finishExam();
    }
    return () => clearInterval(interval);
  }, [timeLeft, status]);

  const checkAttempts = async () => {
    try {
      const storedAttempts = await AsyncStorage.getItem('fiba_exam_attempts');
      const count = storedAttempts ? parseInt(storedAttempts) : 0;
      setAttemptsUsed(count);
      
      if (count >= MAX_ATTEMPTS) {
        setStatus('locked');
      } else {
        setStatus('intro');
      }
    } catch (e) { console.error(e); }
  };

  const startExam = async () => {
    // Verificar última vez por seguridad
    if (attemptsUsed >= MAX_ATTEMPTS) {
      setStatus('locked');
      return;
    }

    // Barajar
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, QUESTIONS_PER_EXAM));
    setAnswers([]);
    setCurrentIdx(0);
    setTimeLeft(EXAM_DURATION);
    setScore(0);
    setShowReview(false);
    setStatus('active');
  };

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = optionIdx;
    setAnswers(newAnswers);

    if (currentIdx < QUESTIONS_PER_EXAM - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      finishExam(newAnswers);
    }
  };

  const finishExam = async (finalAnswers?: number[], forceFail = false) => {
    const answersToCheck = finalAnswers || answers;
    let correctCount = 0;
    
    if (!forceFail) {
      questions.forEach((q, idx) => {
        if (answersToCheck[idx] === q.correctAnswer) correctCount++;
      });
    }

    const finalScore = forceFail ? 0 : Math.round((correctCount / QUESTIONS_PER_EXAM) * 100);
    setScore(finalScore);
    const isPassed = finalScore >= MIN_SCORE_PERCENT;
    setPassed(isPassed);
    
    // 🔥 ACTUALIZAR INTENTOS
    const newAttempts = attemptsUsed + 1;
    setAttemptsUsed(newAttempts);
    await AsyncStorage.setItem('fiba_exam_attempts', newAttempts.toString());

    if (isPassed) {
      await AsyncStorage.setItem('fiba_exam_passed', 'true');
    } else if (newAttempts >= MAX_ATTEMPTS) {
      // 💀 MUERTE SÚBITA: REVOCAR ACCESO
      await revokeAccess();
    }
    
    setStatus('finished');
  };

  const revokeAccess = async () => {
    // Borrar la clave de acceso del aula
    await AsyncStorage.removeItem('fiba_pro_access');
    // Borrar progreso del examen para que si paga de nuevo, empiece de 0
    await AsyncStorage.removeItem('fiba_exam_attempts');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- VISTAS ---

  if (status === 'loading') return <View style={styles.container}><ActivityIndicator color="#fbbf24" /></View>;

  // 1. BLOQUEADO (Game Over)
  if (status === 'locked') {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <XCircle size={80} color="#ef4444" style={{ marginBottom: 20 }} />
          <Text style={styles.title}>ACCESO REVOCADO</Text>
          <Text style={styles.subtitle}>HAS AGOTADO TUS 2 OPORTUNIDADES</Text>
          <Text style={styles.infoText}>
            No has superado el estándar mínimo para la certificación FIBA. 
            Tu acceso al Aula Virtual ha sido bloqueado.
          </Text>
          <Text style={styles.infoText}>
            Para intentar certificarte de nuevo, deberás matricularte (pagar) nuevamente.
          </Text>
          <TouchableOpacity style={styles.btnDanger} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.btnText}>SALIR AL MENÚ</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // 2. INTRO
  if (status === 'intro') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.centerContent}>
          <Award size={80} color="#fbbf24" style={{ marginBottom: 20 }} />
          <Text style={styles.title}>EXAMEN FINAL</Text>
          <Text style={styles.subtitle}>INTENTO {attemptsUsed + 1} DE {MAX_ATTEMPTS}</Text>
          
          <View style={styles.warningBox}>
            <AlertTriangle color="#fbbf24" size={24} style={{marginBottom: 10}} />
            <Text style={styles.warningTitle}>¡ATENCIÓN!</Text>
            <Text style={styles.warningText}>
              Tienes <b>{MAX_ATTEMPTS - attemptsUsed} vidas</b> restantes. 
              Si fallas este examen, {attemptsUsed === 1 ? "perderás tu acceso al curso permanentemente." : "te quedará solo una oportunidad."}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoRow}>• Preguntas: {QUESTIONS_PER_EXAM}</Text>
            <Text style={styles.infoRow}>• Tiempo: 40 Minutos</Text>
            <Text style={styles.infoRow}>• Aprobación: {MIN_SCORE_PERCENT}%</Text>
          </View>

          <TouchableOpacity style={styles.btnPrimary} onPress={startExam}>
            <Text style={styles.btnText}>COMENZAR AHORA</Text>
            <ArrowRight color="#000" size={20} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20 }}>
            <Text style={{ color: '#64748b' }}>Volver a estudiar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // 3. EXAMEN ACTIVO
  if (status === 'active') {
    const question = questions[currentIdx];
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.progressText}>Pregunta {currentIdx + 1} / {QUESTIONS_PER_EXAM}</Text>
          <View style={styles.timerBox}>
            <Timer size={18} color={timeLeft < 60 ? "#ef4444" : "#fbbf24"} />
            <Text style={[styles.timerText, timeLeft < 60 && {color: '#ef4444'}]}>{formatTime(timeLeft)}</Text>
          </View>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${((currentIdx + 1) / QUESTIONS_PER_EXAM) * 100}%` }]} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.questionText}>{question.text}</Text>
          {question.options.map((opt, idx) => (
            <TouchableOpacity key={idx} style={styles.optionBtn} onPress={() => handleAnswer(idx)}>
              <View style={styles.optionCircle}>
                <Text style={styles.optionLetter}>{String.fromCharCode(65 + idx)}</Text>
              </View>
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }

  // 4. RESULTADOS (CON REVISIÓN)
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.centerContent}>
        
        {passed ? (
          // --- APROBADO ---
          <View style={styles.resultCard}>
            <FileCheck size={60} color="#22c55e" style={{ marginBottom: 15 }} />
            <Text style={[styles.resultTitle, { color: '#22c55e' }]}>¡APROBADO!</Text>
            <Text style={styles.scoreBig}>{score}%</Text>
            <Text style={styles.resultDesc}>¡Felicidades! Has obtenido tu certificación oficial.</Text>
            
            <View style={styles.licenseBox}>
              <Text style={styles.licenseHeader}>LICENCIA DIGITAL FIBA</Text>
              <Text style={styles.licenseName}>ÁRBITRO CERTIFICADO</Text>
              <Text style={styles.licenseId}>ID: PRO-{Math.floor(Math.random() * 100000)}</Text>
            </View>
            
            <TouchableOpacity style={[styles.btnPrimary, {marginTop: 20}]} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.btnText}>IR AL PANEL</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // --- REPROBADO ---
          <View style={{width: '100%'}}>
            <View style={styles.resultCard}>
              <XCircle size={60} color="#ef4444" style={{ marginBottom: 15 }} />
              <Text style={[styles.resultTitle, { color: '#ef4444' }]}>NO SUPERADO</Text>
              <Text style={[styles.scoreBig, { color: '#ef4444' }]}>{score}%</Text>
              
              {attemptsUsed >= MAX_ATTEMPTS ? (
                <Text style={[styles.resultDesc, {fontWeight: 'bold', color: '#ef4444'}]}>
                  HAS AGOTADO TUS INTENTOS. TU ACCESO HA SIDO REVOCADO.
                </Text>
              ) : (
                <Text style={styles.resultDesc}>
                  Necesitas 80% para aprobar. Te queda <b>1 intento</b>. Revisa tus fallos abajo.
                </Text>
              )}
            </View>

            {/* BOTONES DE ACCIÓN */}
            {attemptsUsed >= MAX_ATTEMPTS ? (
              <TouchableOpacity style={styles.btnDanger} onPress={() => navigation.navigate('Home')}>
                <Lock color="#fff" size={20} />
                <Text style={[styles.btnText, {color: '#fff'}]}>SALIR (ACCESO BLOQUEADO)</Text>
              </TouchableOpacity>
            ) : (
              !showReview ? (
                <TouchableOpacity style={styles.btnReview} onPress={() => setShowReview(true)}>
                  <Eye color="#000" size={20} />
                  <Text style={styles.btnText}>REVISAR MIS FALLOS</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.btnPrimary} onPress={startExam}>
                  <RefreshCcw color="#000" size={20} />
                  <Text style={styles.btnText}>USAR ÚLTIMA VIDA</Text>
                </TouchableOpacity>
              )
            )}

            {/* MODO REVISIÓN (FEEDBACK) */}
            {showReview && (
              <View style={styles.reviewContainer}>
                <Text style={styles.reviewTitle}>ANÁLISIS DE ERRORES</Text>
                {questions.map((q, idx) => {
                  const userAnswer = answers[idx];
                  const isCorrect = userAnswer === q.correctAnswer;
                  if (isCorrect) return null; // Solo mostrar errores para no hacer scroll infinito

                  return (
                    <View key={idx} style={styles.reviewItem}>
                      <Text style={styles.reviewQuestion}>{idx + 1}. {q.text}</Text>
                      
                      <View style={styles.reviewRow}>
                        <XCircle size={16} color="#ef4444" />
                        <Text style={styles.reviewWrong}>Tu respuesta: {q.options[userAnswer]}</Text>
                      </View>
                      
                      <View style={styles.reviewRow}>
                        <CheckCircle size={16} color="#22c55e" />
                        <Text style={styles.reviewRight}>Correcta: {q.options[q.correctAnswer]}</Text>
                      </View>
                      
                      <Text style={styles.reviewExplanation}>💡 {q.explanation}</Text>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  centerContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  
  title: { fontSize: 24, fontWeight: '900', color: '#fff', textAlign: 'center', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#fbbf24', marginBottom: 20, letterSpacing: 1, fontWeight: 'bold' },
  
  warningBox: { backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: 15, borderRadius: 12, width: '100%', marginBottom: 20, borderWidth: 1, borderColor: '#ef4444', alignItems: 'center' },
  warningTitle: { color: '#ef4444', fontWeight: 'bold', marginBottom: 5 },
  warningText: { color: '#fca5a5', textAlign: 'center', fontSize: 13 },

  infoBox: { backgroundColor: '#1e293b', padding: 20, borderRadius: 12, width: '100%', marginBottom: 30, borderWidth: 1, borderColor: '#334155' },
  infoRow: { color: '#cbd5e1', fontSize: 16, marginBottom: 8 },

  btnPrimary: { backgroundColor: '#fbbf24', paddingVertical: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', justifyContent: 'center', marginBottom: 15 },
  btnDanger: { backgroundColor: '#ef4444', paddingVertical: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', justifyContent: 'center', marginBottom: 15 },
  btnReview: { backgroundColor: '#94a3b8', paddingVertical: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', justifyContent: 'center', marginBottom: 15 },
  btnText: { color: '#000', fontWeight: '900', fontSize: 16 },

  // Active Exam
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, paddingTop: 50, alignItems: 'center' },
  progressText: { color: '#94a3b8', fontWeight: 'bold' },
  timerBox: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#1e293b', padding: 8, borderRadius: 8, borderWidth: 1, borderColor: '#fbbf24' },
  timerText: { color: '#fbbf24', fontWeight: 'bold', fontFamily: 'monospace' },
  progressBarBg: { height: 4, backgroundColor: '#1e293b', width: '100%' },
  progressBarFill: { height: '100%', backgroundColor: '#fbbf24' },
  scrollContent: { padding: 20 },
  questionText: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 30, lineHeight: 28 },
  optionBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', padding: 15, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  optionCircle: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#64748b', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  optionLetter: { color: '#64748b', fontWeight: 'bold' },
  optionText: { color: '#e2e8f0', fontSize: 16, flex: 1 },

  // Results
  resultCard: { backgroundColor: '#1e293b', padding: 30, borderRadius: 20, alignItems: 'center', width: '100%', marginBottom: 30, borderWidth: 1, borderColor: '#334155' },
  resultTitle: { fontSize: 24, fontWeight: '900', marginBottom: 5 },
  scoreBig: { fontSize: 60, fontWeight: '900', color: '#22c55e', marginBottom: 10 },
  resultDesc: { color: '#94a3b8', textAlign: 'center', marginBottom: 20 },
  
  licenseBox: { backgroundColor: '#0f172a', padding: 20, borderRadius: 10, width: '100%', borderLeftWidth: 4, borderLeftColor: '#fbbf24', marginTop: 10 },
  licenseHeader: { color: '#fbbf24', fontSize: 10, fontWeight: 'bold', letterSpacing: 2 },
  licenseName: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 5 },
  licenseId: { color: '#64748b', fontSize: 12, marginTop: 2 },

  // Review
  reviewContainer: { marginTop: 20, width: '100%' },
  reviewTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  reviewItem: { backgroundColor: '#1e293b', padding: 15, borderRadius: 10, marginBottom: 10, borderLeftWidth: 3, borderLeftColor: '#ef4444' },
  reviewQuestion: { color: '#fff', fontWeight: 'bold', marginBottom: 10 },
  reviewRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  reviewWrong: { color: '#ef4444', fontSize: 12 },
  reviewRight: { color: '#22c55e', fontSize: 12, fontWeight: 'bold' },
  reviewExplanation: { color: '#fbbf24', fontSize: 11, marginTop: 8, fontStyle: 'italic' }
});