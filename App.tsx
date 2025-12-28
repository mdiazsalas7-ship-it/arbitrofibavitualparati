import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { auth } from './firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';

// Importación de pantallas
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import QuizScreen from './src/screens/QuizScreen';
import ClassroomScreen from './src/screens/ClassroomScreen';
import RulesScreen from './src/screens/RulesScreen';
import SignalsScreen from './src/screens/SignalsScreen';
import VirtualJudgeScreen from './src/screens/VirtualJudgeScreen';
import ToolsScreen from './src/screens/ToolsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // Vigilante de sesión: Detecta cambios en Firebase Auth
    const subscriber = onAuthStateChanged(auth, (userState) => {
      setUser(userState);
      if (initializing) setInitializing(false);
    });
    return subscriber; 
  }, []);

  if (initializing) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          // GRUPO PRIVADO: Solo accesible si estás logueado
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} />
            <Stack.Screen name="Classroom" component={ClassroomScreen} />
            <Stack.Screen name="Rules" component={RulesScreen} />
            <Stack.Screen name="Signals" component={SignalsScreen} />
            <Stack.Screen name="VirtualJudge" component={VirtualJudgeScreen} />
            <Stack.Screen name="Tools" component={ToolsScreen} />
          </>
        ) : (
          // GRUPO PÚBLICO: Si no hay usuario, la App solo conoce esta pantalla
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}