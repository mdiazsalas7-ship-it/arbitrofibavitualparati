import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  KeyboardAvoidingView, 
  Platform, 
  ActivityIndicator, 
  Keyboard, 
  StatusBar,
  Image,
  Alert
} from 'react-native';
import { Send, ArrowLeft, User, Mic } from 'lucide-react-native';
import { FIBA_RULEBOOK } from '../data/fibaRules';

// =========================================================================
// ⚙️ CONFIGURACIÓN
// =========================================================================
const OPENROUTER_API_KEY = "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"; 
const AI_MODEL = "openai/gpt-4o-mini";
const REFEREE_ICON_URL = "https://i.postimg.cc/hPLX3zVD/download.jpg";
// =========================================================================

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export default function VirtualJudgeScreen({ navigation }: any) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const inputRef = useRef<TextInput>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Saludos. Soy el Instructor Técnico. Consultaré la base de datos completa (Reglamento + OBRI) para analizar tu jugada.',
      sender: 'bot'
    }
  ]);

  const findRelevantRules = (query: string) => {
    const lowerQuery = query.toLowerCase();
    const keywords = lowerQuery.split(' ');
    
    if (lowerQuery.match(/golp|peg|agred|puñetazo|patada/)) keywords.push("violencia", "descalificante", "38");
    if (lowerQuery.match(/insult|grita|respeta|gesto/)) keywords.push("técnica", "comportamiento", "36");
    if (lowerQuery.match(/pasos|caminar|correr/)) keywords.push("avance", "ilegal", "25");
    if (lowerQuery.match(/campo atras|vuelve|zona trasera/)) keywords.push("pista", "trasera", "30");

    const relevant = FIBA_RULEBOOK.flatMap(chapter => chapter.articles)
      .map(art => {
        let score = 0;
        const content = art.content.toLowerCase();
        const title = art.title.toLowerCase();
        
        keywords.forEach(word => {
          if (word.length < 3) return;
          if (title.includes(word)) score += 10;
          if (content.includes(word)) score += 3;
          if (art.keywords?.includes(word)) score += 5;
        });

        return { article: art, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(item => `DOCUMENTO OFICIAL [${item.article.title}]:\n"${item.article.content}"`);

    return relevant.join('\n\n');
  };

  const askTheExpert = async (query: string) => {
    const contextData = findRelevantRules(query);
    const systemInstruction = contextData 
      ? `Usa EXCLUSIVAMENTE la siguiente información extraída de la Base de Datos Oficial (Reglamento/OBRI) para responder:\n\n${contextData}`
      : `No se encontraron artículos específicos en la base de datos para esta búsqueda. Usa tu conocimiento general del Reglamento FIBA pero indícalo.`;

    try {
      if (OPENROUTER_API_KEY.includes("TU_CLAVE_AQUI")) throw new Error("FALTA_KEY");

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://arbitro-elite.app",
          "X-Title": "Arbitro Elite App",
        },
        body: JSON.stringify({
          "model": AI_MODEL,
          "temperature": 0.1,
          "messages": [
            {
              "role": "system",
              "content": `Actúa como COMISARIO TÉCNICO FIBA.
              
              ${systemInstruction}

              ⚠️ PROTOCOLO DE RESPUESTA:
              1. Debes CITAR el Artículo u OBRI basándote estrictamente en el texto proporcionado arriba.
              2. Si el texto proporcionado contiene la regla, úsala.
              3. Usa terminología FIBA en Español (No uses términos de fútbol como "Tarjeta Roja").
              
              ESTRUCTURA:
              🎯 VEREDICTO: [Falta/Violación exacta]
              📖 ANÁLISIS: [Explicación técnica citando la fuente proporcionada]
              ⚡ ACCIÓN: [Señalización arbitral]
              ⚖️ REANUDACIÓN: [Procedimiento exacto]`
            },
            {
              "role": "user",
              "content": query
            }
          ]
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message || "Error API");
      const aiResponse = data.choices?.[0]?.message?.content;
      if (!aiResponse) throw new Error("Sin respuesta");
      return aiResponse;

    } catch (error: any) {
      console.log("Error IA:", error);
      if (error.message === "FALTA_KEY") return "⚠️ ERROR: Pega tu API Key de OpenRouter.";
      return "📡 Error de conexión con el servidor de IA.";
    }
  };

  const processQuery = async (text: string) => {
    Keyboard.dismiss();
    setMessages(prev => [...prev, { id: Date.now().toString(), text: text, sender: 'user' }]);
    setIsTyping(true);
    const responseText = await askTheExpert(text);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: responseText, sender: 'bot' }]);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText(''); 
    processQuery(text);
  };

  const handleMicPress = () => {
    inputRef.current?.focus();
    Alert.alert("Dictado", "Usa el micrófono 🎙️ de tu teclado.");
  };

  const renderItem = ({ item }: { item: Message }) => {
    const isBot = item.sender === 'bot';
    return (
      <View style={[styles.msgContainer, isBot ? styles.msgLeft : styles.msgRight]}>
        <View style={[styles.avatar, isBot ? styles.avatarBot : styles.avatarUser]}>
          {isBot ? (
            <Image source={{ uri: REFEREE_ICON_URL }} style={styles.avatarImage} />
          ) : (
            <User size={20} color="#fff" />
          )}
        </View>
        <View style={[styles.bubble, isBot ? styles.bubbleBot : styles.bubbleUser]}>
          <Text style={[styles.msgText, isBot ? styles.textBot : styles.textUser]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Image source={{ uri: REFEREE_ICON_URL }} style={styles.headerImage} />
          <View>
            <Text style={styles.headerTitle}>JUEZ EXPERTO</Text>
            <Text style={styles.headerSubtitle}>Base de Datos: FIBA & OBRI</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />

        {isTyping && (
          <View style={styles.typingContainer}>
            <ActivityIndicator size="small" color="#fbbf24" />
            <Text style={styles.typingText}>Analizando Reglamento y OBRI...</Text>
          </View>
        )}

        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.micBtn} onPress={handleMicPress}>
            <Mic color="#fbbf24" size={22} />
          </TouchableOpacity>
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Consulta la jugada..."
            placeholderTextColor="#64748b"
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]} 
            onPress={handleSend}
            disabled={!inputText.trim() || isTyping}
          >
            <Send color="#fff" size={20} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 15, paddingTop: 50, backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#334155' },
  backBtn: { marginRight: 15 },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerImage: { width: 40, height: 40, borderRadius: 20, marginRight: 12, borderWidth: 1, borderColor: '#fbbf24' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  headerSubtitle: { color: '#fbbf24', fontSize: 12, fontWeight: '600' },
  listContent: { padding: 15, paddingBottom: 10 },
  msgContainer: { flexDirection: 'row', marginBottom: 20, alignItems: 'flex-end' },
  msgLeft: { alignSelf: 'flex-start', marginRight: 40 },
  msgRight: { alignSelf: 'flex-end', marginLeft: 40, flexDirection: 'row-reverse' },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  avatarBot: { backgroundColor: 'transparent', marginRight: 8 }, 
  avatarUser: { backgroundColor: '#3b82f6', marginLeft: 8 },
  avatarImage: { width: 38, height: 38, resizeMode: 'cover' }, 
  bubble: { padding: 12, borderRadius: 16, maxWidth: '100%' },
  bubbleBot: { backgroundColor: '#334155', borderBottomLeftRadius: 4 },
  bubbleUser: { backgroundColor: '#2563eb', borderBottomRightRadius: 4 },
  textBot: { 
    color: '#e2e8f0', 
    fontSize: 15, 
    lineHeight: 22, 
    fontWeight: '400',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif' // Eliminado Menlo/Monospace
  }, 
  textUser: { 
    color: '#fff', 
    fontSize: 15, 
    lineHeight: 22,
    fontWeight: '400',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif'
  },
  msgText: { fontSize: 15 },
  typingContainer: { flexDirection: 'row', alignItems: 'center', paddingLeft: 20, marginBottom: 10 },
  typingText: { color: '#fbbf24', fontSize: 12, marginLeft: 8 },
  inputBar: { flexDirection: 'row', padding: 10, backgroundColor: '#1e293b', alignItems: 'flex-end', borderTopWidth: 1, borderTopColor: '#334155' },
  micBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: 5 },
  input: { flex: 1, backgroundColor: '#0f172a', borderRadius: 20, color: '#fff', paddingHorizontal: 15, paddingVertical: 10, maxHeight: 100, fontSize: 16 },
  sendBtn: { backgroundColor: '#3b82f6', width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  sendBtnDisabled: { backgroundColor: '#475569', opacity: 0.5 },
});