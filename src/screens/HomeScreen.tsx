import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  ImageBackground,
  Dimensions,
  Image
} from 'react-native';
import { auth } from '../../firebaseConfig';
import { 
  Trophy, 
  BookOpen, 
  Gavel, 
  LogOut,
  FileSignature
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// FONDO DE PANTALLA PRINCIPAL (El que ya aprobaste)
const BG_IMAGE = "https://i.postimg.cc/T2bQJFPZ/Curso-arbitro.webp";

// NUEVO LOGO DE LA ZONA TÉCNICA
const HERO_LOGO = "https://i.postimg.cc/mD5q1H8k/unnamed.jpg";

export default function HomeScreen({ navigation }: any) {
  const [userName, setUserName] = useState('Colega');

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const name = user.displayName || (user.email ? user.email.split('@')[0] : 'Arbitro');
      setUserName(name.charAt(0).toUpperCase() + name.slice(1));
    }
  }, []);

  const handleSignOut = async () => {
    try { await auth.signOut(); } catch (error) { console.log(error); }
  };

  // Componente de Tarjeta (Botón Grande)
  const MenuCard = ({ title, icon, color, route }: any) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate(route)}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '20', borderColor: color }]}> 
        {React.cloneElement(icon, { color: color, size: 32 })}
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={{ uri: BG_IMAGE }} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>HOLA, {userName.toUpperCase()}</Text>
            <Text style={styles.appTitle}>ARBITRO VIRTUAL <Text style={{color:'#ea580c'}}>APP</Text></Text>
          </View>
          
          <TouchableOpacity onPress={handleSignOut} style={styles.profileBtn}>
            <Image 
              source={{ uri: `https://ui-avatars.com/api/?name=${userName}&background=ea580c&color=fff&bold=true` }} 
              style={styles.avatar} 
            />
            <View style={styles.logoutBadge}>
                <LogOut size={10} color="#fff" />
            </View>
          </TouchableOpacity>
        </View>

        {/* LOGO CENTRAL (IMAGEN PERSONALIZADA) */}
        <View style={styles.heroContainer}>
            <View style={styles.heroCircle}>
               <Image 
                 source={{ uri: HERO_LOGO }} 
                 style={styles.heroImage} 
                 resizeMode="cover"
               />
            </View>
            <Text style={styles.heroText}>ZONA TÉCNICA</Text>
            <Text style={styles.heroSubText}>Panel Oficial de Arbitraje</Text>
        </View>

        {/* REJILLA DE MENÚ */}
        <ScrollView contentContainerStyle={styles.gridContainer} showsVerticalScrollIndicator={false}>
          
          <View style={styles.row}>
            <MenuCard 
              title="AULA VIRTUAL" 
              icon={<BookOpen />} 
              color="#3b82f6" // Azul
              route="Classroom"
            />
            <MenuCard 
              title="JUEZ VIRTUAL" 
              icon={<Gavel />} 
              color="#a855f7" // Morado
              route="VirtualJudge"
            />
          </View>

          <View style={styles.row}>
            <MenuCard 
              title="ACTA DIGITAL" 
              icon={<FileSignature />} 
              color="#ea580c" // Naranja
              route="Tools"
            />
            <MenuCard 
              title="TRIVIA FIBA" 
              icon={<Trophy />} 
              color="#fbbf24" // Dorado
              route="Quiz"
            />
          </View>

        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(10, 15, 30, 0.80)', paddingTop: 60, paddingHorizontal: 20 },
  
  // HEADER
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  greeting: { color: '#94a3b8', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 2 },
  appTitle: { color: '#fff', fontSize: 24, fontWeight: '900', fontStyle: 'italic' },
  
  profileBtn: { position: 'relative' },
  avatar: { width: 45, height: 45, borderRadius: 25, borderWidth: 2, borderColor: '#ea580c' },
  logoutBadge: { 
    position: 'absolute', bottom: -2, right: -2, 
    backgroundColor: '#ef4444', padding: 4, borderRadius: 10, 
    borderWidth: 2, borderColor: '#0f172a' 
  },

  // HERO CENTRAL
  heroContainer: { alignItems: 'center', marginVertical: 35 },
  heroCircle: { 
    width: 100, height: 100, borderRadius: 50, 
    backgroundColor: '#000', 
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: "#ea580c", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10,
    overflow: 'hidden' 
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroText: { color: '#fff', fontSize: 20, fontWeight: 'bold', letterSpacing: 2 },
  heroSubText: { color: '#64748b', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginTop: 5 },

  // GRID
  gridContainer: { paddingBottom: 40 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  
  // TARJETAS
  card: {
    width: (width - 55) / 2, 
    backgroundColor: '#1e293b', 
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5
  }
});