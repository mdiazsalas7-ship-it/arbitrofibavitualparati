import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { auth } from '../../firebaseConfig';

export default function ProfileScreen({ navigation }: any) {
  const userEmail = auth.currentUser?.email;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>REF</Text>
        </View>
        <Text style={styles.email}>{userEmail}</Text>
        <Text style={styles.rank}>Rango: Árbitro Rookie</Text>
      </View>

      {/* TARJETA DE SUSCRIPCIÓN (MONETIZACIÓN) */}
      <View style={styles.premiumCard}>
        <View>
          <Text style={styles.planTitle}>PLAN GRATUITO</Text>
          <Text style={styles.planDesc}>Acceso limitado a preguntas</Text>
        </View>
        <TouchableOpacity style={styles.upgradeButton} onPress={() => alert("Aquí iría la pasarela de pago")}>
          <Text style={styles.upgradeText}>MEJORAR</Text>
        </TouchableOpacity>
      </View>

      {/* ESTADÍSTICAS */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Exámenes</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0%</Text>
          <Text style={styles.statLabel}>Precisión</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Racha</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Volver al Panel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#111', padding: 20, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 100, height: 100, backgroundColor: '#333', borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 2, borderColor: '#fbbf24' },
  avatarText: { color: '#fbbf24', fontSize: 24, fontWeight: 'bold' },
  email: { color: '#fff', fontSize: 16, marginBottom: 5 },
  rank: { color: '#888', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 },
  
  premiumCard: { backgroundColor: '#222', padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, borderWidth: 1, borderColor: '#333' },
  planTitle: { color: '#fbbf24', fontWeight: 'bold', fontSize: 16 },
  planDesc: { color: '#666', fontSize: 12 },
  upgradeButton: { backgroundColor: '#fbbf24', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  upgradeText: { color: '#000', fontWeight: 'bold', fontSize: 12 },

  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 40 },
  statBox: { flex: 1, backgroundColor: '#1a1a1a', padding: 20, borderRadius: 12, alignItems: 'center' },
  statNumber: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  statLabel: { color: '#666', fontSize: 12 },

  backButton: { padding: 15, alignItems: 'center' },
  backText: { color: '#666' }
});