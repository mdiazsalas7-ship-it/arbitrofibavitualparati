import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  StatusBar, 
  KeyboardAvoidingView, 
  Platform,
  Alert,
  ActivityIndicator,
  ImageBackground,
  Dimensions,
  ScrollView
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig'; 
import { Lock, Mail, ArrowRight, UserPlus } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

// IMAGEN DE FONDO (La solicitada)
const BACKGROUND_IMAGE = "https://i.postimg.cc/hj2JLSd5/unnamed.jpg"; 

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Atención", "Ingresa tu correo y contraseña.");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      Alert.alert("Error", "Credenciales incorrectas.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    // Asegúrate de tener creada la ruta 'Register' en tu App.tsx o cambia esto
    // navigation.navigate('Register');
    Alert.alert("Registro", "Navegar a pantalla de registro."); 
  };

  return (
    <ImageBackground 
      source={{ uri: BACKGROUND_IMAGE }} 
      style={styles.backgroundImage} 
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* CAPA OSCURA PARA LEER EL TEXTO (GRADIENTE VISUAL) */}
      <View style={styles.overlay}>
        
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            
            {/* --- 1. TÍTULO (ARRIBA) --- */}
            <View style={styles.header}>
              <Text style={styles.titleMain}>ARBITRO VIRTUAL</Text>
              <Text style={styles.titleSub}>FIBA</Text>
            </View>

            {/* ESPACIO FLEXIBLE (Empuja el formulario abajo) */}
            <View style={{ flex: 1, minHeight: 100 }} />

            {/* --- 2. FORMULARIO (ABAJO) --- */}
            <View style={styles.formCard}>
              
              <Text style={styles.cardTitle}>ACCESO DE USUARIOS</Text>

              {/* Input Email */}
              <View style={styles.inputContainer}>
                <Mail color="#cbd5e1" size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Correo Electrónico"
                  placeholderTextColor="#94a3b8"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Input Password */}
              <View style={styles.inputContainer}>
                <Lock color="#cbd5e1" size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor="#94a3b8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              {/* Botón Login */}
              <TouchableOpacity 
                style={styles.loginBtn} 
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Text style={styles.loginBtnText}>ENTRAR</Text>
                    <ArrowRight color="#fff" size={20} />
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Recuperar Contraseña</Text>
              </TouchableOpacity>

              {/* DIVISOR */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>O</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* --- 3. BOTÓN REGISTRO --- */}
              <TouchableOpacity 
                style={styles.registerBtn} 
                onPress={handleRegister}
                activeOpacity={0.8}
              >
                <Text style={styles.registerText}>CREAR CUENTA NUEVA</Text>
                <UserPlus color="#ea580c" size={18} style={{marginLeft: 8}}/>
              </TouchableOpacity>

            </View>

          </ScrollView>
        </KeyboardAvoidingView>
      
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  overlay: {
    flex: 1,
    // Gradiente simulado: más oscuro abajo para que el formulario resalte
    backgroundColor: 'rgba(0,0,0,0.3)', 
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingBottom: 40,
    justifyContent: 'space-between', // Separa Header y Formulario
  },
  
  // HEADER
  header: {
    alignItems: 'center',
    marginTop: 80, // Título bien arriba
  },
  titleMain: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 1,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 5,
  },
  titleSub: {
    fontSize: 50, // FIBA grande
    fontWeight: '900',
    color: '#ea580c', // Naranja FIBA
    letterSpacing: 4,
    marginTop: -10,
    fontStyle: 'italic',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },

  // FORMULARIO FLOTANTE
  formCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.90)', // Fondo oscuro sólido pero con toque glass
    borderRadius: 24,
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
    marginBottom: 20, // Margen inferior para que no pegue al borde
  },
  cardTitle: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 20,
    textAlign: 'center',
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#334155',
    height: 55,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    height: '100%',
  },

  // BOTÓN LOGIN
  loginBtn: {
    backgroundColor: '#b91c1c', // Rojo Intenso
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 55,
    borderRadius: 14,
    marginTop: 10,
    shadowColor: '#b91c1c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  loginBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
    marginRight: 8,
  },
  
  forgotContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  forgotText: {
    color: '#cbd5e1',
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  // DIVISOR
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#334155',
  },
  dividerText: {
    color: '#64748b',
    paddingHorizontal: 10,
    fontSize: 12,
    fontWeight: 'bold',
  },

  // BOTÓN REGISTRO (SECUNDARIO)
  registerBtn: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ea580c', // Borde Naranja
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 14,
  },
  registerText: {
    color: '#ea580c',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  }
});