import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Linking, ActivityIndicator, ImageBackground, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BookOpen, Hand, PlayCircle, Lock, CheckCircle, ChevronRight, FileText, ClipboardList, GraduationCap, Award, Book, Scale, Users } from 'lucide-react-native';

// --- CONFIGURACIÓN ---
const ACCESS_CODE = "CJOBA2025"; 
const CLASSROOM_BG = "https://i.postimg.cc/66V3J8R9/a29d8dd7-referees-fiba-world-cup.jpg";

// --- ESTRUCTURA DEL CURSO ---
const COURSE_STRUCTURE = [
  {
    id: 'mod-1',
    title: 'MÓDULO 1: FUNDAMENTOS Y FILOSOFÍA',
    description: 'La base del arbitraje moderno y el control de juego.',
    units: [
      { id: 'vid-1', title: 'Clase 1: Mecánica y Posicionamiento', type: 'video', duration: '66 min', url: 'https://www.youtube.com/watch?v=llBtCCcvJqU' },
      { id: 'read-1', title: 'Lectura: El Árbitro Moderno', type: 'article', duration: 'PDF', url: 'https://www.canva.com/design/DAG6Rk_dqbA/97MiafkEl3b6X9CBJZo43g/view' },
    ]
  },
  {
    id: 'mod-2',
    title: 'MÓDULO 2: GESTIÓN DE CONFLICTOS',
    description: 'Psicología, comunicación y manejo de situaciones.',
    units: [
      { id: 'vid-2', title: 'Clase 2: Gestión de Partido', type: 'video', duration: '101 min', url: 'https://www.youtube.com/watch?v=BhpT5RWYo7s' },
      { id: 'task-1', title: 'TAREA: El Desafío del Crew Chief', type: 'task', duration: 'Práctica', description: 'Graba un video de 5 min simulando tu charla pre-partido.' },
    ]
  },
  {
    id: 'mod-3',
    title: 'MÓDULO 3: CRITERIO Y VIOLACIONES',
    description: 'Análisis profundo del reglamento técnico.',
    units: [
      { id: 'vid-3', title: 'Clase 3: Contactos y Faltas', type: 'video', duration: '64 min', url: 'https://www.youtube.com/watch?v=Zp4BEp4y4oU' },
      { id: 'read-2', title: 'Master Class: Cognición', type: 'article', duration: 'PDF', url: 'https://www.canva.com/design/DAG6SjsJw9o/pGVg8OVbzUgk9BEc6WNiRw/view' },
    ]
  }
];

export default function ClassroomScreen({ navigation }: any) {
  const [isAccessGranted, setIsAccessGranted] = useState(false);
  const [inputCode, setInputCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'course' | 'library'>('course');
  const [completedUnits, setCompletedUnits] = useState<string[]>([]);

  const totalUnits = COURSE_STRUCTURE.reduce((acc, mod) => acc + mod.units.length, 0);
  const progressPercent = Math.round((completedUnits.length / totalUnits) * 100);

  useEffect(() => { checkAccess(); }, []);

  const checkAccess = async () => {
    try {
      const access = await AsyncStorage.getItem('fiba_pro_access');
      const completed = await AsyncStorage.getItem('fiba_completed_units');
      if (access === 'true') setIsAccessGranted(true);
      if (completed) setCompletedUnits(JSON.parse(completed));
    } catch (e) { console.log(e); }
    setLoading(false);
  };

  const handleUnlock = async () => {
    if (inputCode.toUpperCase().trim() === ACCESS_CODE) {
      await AsyncStorage.setItem('fiba_pro_access', 'true');
      setIsAccessGranted(true);
      Alert.alert("¡Acceso Concedido!", "Bienvenido al Curso Oficial.");
    } else {
      Alert.alert("Error", "Código incorrecto.");
    }
  };

  const handleUnitPress = (unit: any) => {
    if (unit.type === 'task') {
      Alert.alert("Tarea Práctica", unit.description, [{ text: "Completar", onPress: () => markComplete(unit.id) }]);
    } else {
      Linking.openURL(unit.url);
      setTimeout(() => {
        Alert.alert("Progreso", "¿Finalizaste la lección?", [{ text: "Sí", onPress: () => markComplete(unit.id) }, { text: "No" }]);
      }, 5000);
    }
  };

  const markComplete = async (id: string) => {
    if (!completedUnits.includes(id)) {
      const newCompleted = [...completedUnits, id];
      setCompletedUnits(newCompleted);
      await AsyncStorage.setItem('fiba_completed_units', JSON.stringify(newCompleted));
    }
  };

  if (loading) return <View style={styles.center}><ActivityIndicator color="#fbbf24" /></View>;

  if (!isAccessGranted) {
    return (
      <ImageBackground source={{ uri: CLASSROOM_BG }} style={styles.backgroundImage} resizeMode="cover">
        <View style={styles.overlay}>
          <View style={styles.lockContainer}>
            <Lock color="#fbbf24" size={50} style={{marginBottom:20}}/>
            <Text style={styles.lockTitle}>ÁREA RESTRINGIDA</Text>
            <Text style={styles.lockText}>Ingresa tu código de árbitro oficial.</Text>
            <TextInput style={styles.input} placeholder="CÓDIGO DE ACCESO" placeholderTextColor="#aaa" value={inputCode} onChangeText={setInputCode} autoCapitalize="characters" />
            <TouchableOpacity style={styles.unlockButton} onPress={handleUnlock}><Text style={styles.unlockButtonText}>ACCEDER</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{marginTop:20}}><Text style={{color:'#ccc'}}>Volver</Text></TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground source={{ uri: CLASSROOM_BG }} style={styles.backgroundImage} resizeMode="cover">
      <View style={styles.overlay}>
        <StatusBar barStyle="light-content" />
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← SALIR</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ACADEMIA FIBA</Text>
          <View style={{width: 50}} />
        </View>

        {/* PROGRESS */}
        <View style={styles.progressContainer}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabelText}>PROGRESO DEL CURSO</Text>
            <Text style={styles.progressPercent}>{progressPercent}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
        </View>

        {/* TABS */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity style={[styles.tab, activeTab === 'course' && styles.activeTab]} onPress={() => setActiveTab('course')}>
            <GraduationCap size={16} color={activeTab === 'course' ? '#fff' : '#ccc'} />
            <Text style={[styles.tabText, activeTab === 'course' && styles.activeTabText]}>CURSO</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'library' && styles.activeTab]} onPress={() => setActiveTab('library')}>
            <BookOpen size={16} color={activeTab === 'library' ? '#fff' : '#ccc'} />
            <Text style={[styles.tabText, activeTab === 'library' && styles.activeTabText]}>BIBLIOTECA</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.contentScroll} showsVerticalScrollIndicator={false}>
          
          {/* === PESTAÑA 1: CURSO === */}
          {activeTab === 'course' && (
            <View>
              {COURSE_STRUCTURE.map((module) => (
                <View key={module.id} style={styles.moduleCard}>
                  <View style={styles.moduleHeader}>
                    <Text style={styles.moduleTitle}>{module.title}</Text>
                    <Text style={styles.moduleDesc}>{module.description}</Text>
                  </View>
                  <View style={styles.unitList}>
                    {module.units.map((unit) => {
                      const isCompleted = completedUnits.includes(unit.id);
                      let Icon = unit.type === 'video' ? PlayCircle : (unit.type === 'task' ? ClipboardList : FileText);
                      return (
                        <TouchableOpacity key={unit.id} style={[styles.unitItem, isCompleted && styles.unitItemCompleted]} onPress={() => handleUnitPress(unit)}>
                          <View style={[styles.unitIconBox, isCompleted ? {backgroundColor: '#064e3b'} : {backgroundColor: 'rgba(255,255,255,0.1)'}]}>
                            <Icon size={20} color={isCompleted ? '#4ade80' : '#fbbf24'} />
                          </View>
                          <View style={{flex: 1}}>
                            <Text style={[styles.unitTitle, isCompleted && {color: '#aaa', textDecorationLine: 'line-through'}]}>{unit.title}</Text>
                            <Text style={styles.unitMeta}>{unit.type.toUpperCase()} • {unit.duration}</Text>
                          </View>
                          {isCompleted ? <CheckCircle size={18} color="#4ade80" /> : <View style={styles.playBtn}><Text style={{fontSize:10, fontWeight:'bold', color:'#000'}}>GO</Text></View>}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              ))}
              
              {/* EXAMEN FINAL */}
              <View style={{ marginTop: 20, paddingBottom: 40 }}>
                <Text style={styles.moduleTitle}>EVALUACIÓN FINAL</Text>
                <View style={styles.moduleCard}>
                  <View style={{ padding: 20, alignItems: 'center' }}>
                    <Award size={40} color={progressPercent === 100 ? "#fbbf24" : "#666"} style={{marginBottom: 10}} />
                    <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>EXAMEN DE CERTIFICACIÓN</Text>
                    <Text style={{color: '#aaa', textAlign: 'center', fontSize: 12, marginBottom: 15}}>
                      {progressPercent === 100 ? "Listo para el examen." : "Completa el 100% para desbloquear."}
                    </Text>
                    <TouchableOpacity 
                      disabled={progressPercent < 100}
                      onPress={() => navigation.navigate('Exam')}
                      style={{
                        backgroundColor: progressPercent === 100 ? '#fbbf24' : 'rgba(255,255,255,0.1)',
                        paddingVertical: 12, paddingHorizontal: 30, borderRadius: 10
                      }}
                    >
                      <Text style={{color: progressPercent === 100 ? '#000' : '#666', fontWeight: 'bold'}}>
                        {progressPercent === 100 ? "COMENZAR EXAMEN" : "BLOQUEADO 🔒"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* === PESTAÑA 2: BIBLIOTECA (AHORA CON 4 SECCIONES) === */}
          {activeTab === 'library' && (
            <View style={{gap: 15}}>
              <Text style={styles.libraryHeader}>BIBLIOTECA OFICIAL</Text>
              
              {/* 1. REGLAMENTO */}
              <TouchableOpacity style={styles.resourceCard} onPress={() => navigation.navigate('Rules', { initialTab: 'REGLAMENTO' })}>
                <View style={[styles.resourceIcon, {backgroundColor: '#ca8a04'}]}>
                  <Scale size={24} color="#fff" />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.resourceTitle}>REGLAMENTO FIBA</Text>
                  <Text style={styles.resourceDesc}>El articulado oficial. La Ley.</Text>
                </View>
                <ChevronRight color="#aaa" />
              </TouchableOpacity>

              {/* 2. OBRI */}
              <TouchableOpacity style={styles.resourceCard} onPress={() => navigation.navigate('Rules', { initialTab: 'OBRI' })}>
                <View style={[styles.resourceIcon, {backgroundColor: '#7c3aed'}]}>
                  <Book size={24} color="#fff" />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.resourceTitle}>OBRI (INTERPRETACIONES)</Text>
                  <Text style={styles.resourceDesc}>Casos prácticos y resoluciones.</Text>
                </View>
                <ChevronRight color="#aaa" />
              </TouchableOpacity>

              {/* 3. MANUAL */}
              <TouchableOpacity style={styles.resourceCard} onPress={() => navigation.navigate('Rules', { initialTab: 'MANUAL' })}>
                <View style={[styles.resourceIcon, {backgroundColor: '#059669'}]}>
                  <Users size={24} color="#fff" />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.resourceTitle}>MANUAL DEL ÁRBITRO</Text>
                  <Text style={styles.resourceDesc}>Mecánica (3PO), señales y protocolo.</Text>
                </View>
                <ChevronRight color="#aaa" />
              </TouchableOpacity>

              {/* 4. SEÑALES (ESTE VA A SIGNALSSCREEN) */}
              <TouchableOpacity style={styles.resourceCard} onPress={() => navigation.navigate('Signals')}>
                <View style={[styles.resourceIcon, {backgroundColor: '#0284c7'}]}>
                  <Hand size={24} color="#fff" />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.resourceTitle}>SEÑALES OFICIALES</Text>
                  <Text style={styles.resourceDesc}>Guía visual rápida de gestos.</Text>
                </View>
                <ChevronRight color="#aaa" />
              </TouchableOpacity>

              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  ⚠️ Toda la documentación está actualizada a las reglas 2025. Utilízala durante tus informes.
                </Text>
              </View>
            </View>
          )}

        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.92)', paddingTop: 50 },
  center: { flex: 1, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  
  // LOCK
  lockContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  lockTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  lockText: { color: '#aaa', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: 'rgba(255,255,255,0.1)', width: '100%', padding: 15, borderRadius: 10, color: '#fff', textAlign: 'center', borderWidth: 1, borderColor: '#334155', marginBottom: 20 },
  unlockButton: { backgroundColor: '#fbbf24', width: '100%', padding: 15, borderRadius: 10, alignItems: 'center' },
  unlockButtonText: { color: '#000', fontWeight: 'bold' },

  // HEADER & GENERAL
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20 },
  backBtn: { padding: 5 },
  backText: { color: '#aaa', fontWeight: 'bold' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '900', letterSpacing: 1 },
  
  progressContainer: { marginHorizontal: 20, marginBottom: 20 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  progressLabelText: { color: '#aaa', fontSize: 10, fontWeight: 'bold' },
  progressPercent: { color: '#fbbf24', fontWeight: 'bold', fontSize: 12 },
  progressBarBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3 },
  progressBarFill: { height: '100%', backgroundColor: '#fbbf24', borderRadius: 3 },

  tabsContainer: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 20, backgroundColor: 'rgba(255,255,255,0.05)', padding: 4, borderRadius: 10 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 8, gap: 8 },
  activeTab: { backgroundColor: 'rgba(255,255,255,0.1)' },
  tabText: { color: '#aaa', fontWeight: 'bold', fontSize: 12 },
  activeTabText: { color: '#fff' },

  contentScroll: { paddingHorizontal: 20, paddingBottom: 50 },

  // CARDS
  moduleCard: { marginBottom: 20, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  moduleHeader: { padding: 15, backgroundColor: 'rgba(0,0,0,0.2)' },
  moduleTitle: { color: '#fbbf24', fontSize: 14, fontWeight: 'bold' },
  moduleDesc: { color: '#aaa', fontSize: 12 },
  
  unitList: { padding: 10 },
  unitItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 10, marginBottom: 5, backgroundColor: 'rgba(0,0,0,0.2)' },
  unitItemCompleted: { opacity: 0.5 },
  unitIconBox: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  unitTitle: { color: '#fff', fontSize: 13, fontWeight: '500' },
  unitMeta: { color: '#aaa', fontSize: 10 },
  playBtn: { backgroundColor: '#fbbf24', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },

  // LIBRARY
  libraryHeader: { color: '#aaa', fontSize: 12, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 },
  resourceCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', gap: 15 },
  resourceIcon: { width: 45, height: 45, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  resourceTitle: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  resourceDesc: { color: '#aaa', fontSize: 11 },
  infoBox: { backgroundColor: 'rgba(251, 191, 36, 0.1)', padding: 15, borderRadius: 10, marginTop: 10 },
  infoText: { color: '#fbbf24', fontSize: 11, textAlign: 'center' }
});