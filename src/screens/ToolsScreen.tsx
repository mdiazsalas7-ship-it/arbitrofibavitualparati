import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  ActivityIndicator, 
  Alert, 
  Keyboard, 
  StatusBar, 
  Platform 
} from 'react-native';
import { ArrowLeft, Download, Copy, Send, Eraser, FileText, CheckCircle, Mic } from 'lucide-react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as Clipboard from 'expo-clipboard';

// IMPORTACIÓN DEL REGLAMENTO REAL
import { FIBA_RULEBOOK } from '../data/fibaRules';

const OPENROUTER_API_KEY = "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"; 
const AI_MODEL = "openai/gpt-4o-mini"; 

// DATOS OFICIALES
const OFFICIAL_DATA = {
  organization: 'Cuerpo de Jueces y Oficiales de Baloncesto de Aragua (CJOBA)',
  shortName: 'CJOBA',
  date: new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }),
  ref: `REF-${Math.random().toString(36).substring(2, 7).toUpperCase()}`
};

export default function ToolsScreen({ navigation }: any) {
  const [inputText, setInputText] = useState('');
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<TextInput>(null);

  // --- LÓGICA DE BÚSQUEDA ---
  const getRulesContext = (text: string) => {
    if (!text) return "";
    const lowerText = text.toLowerCase();
    const searchTerms = [];
    
    if (lowerText.match(/golp|pego|empuj|agred|pelea/)) searchTerms.push("violencia", "descalificante", "contacto", "falta");
    if (lowerText.match(/insult|grito|ofend|falta de respeto/)) searchTerms.push("técnica", "comportamiento", "conducta");
    if (lowerText.match(/pasos|camino|corrio/)) searchTerms.push("avance", "ilegal", "25");
    if (lowerText.match(/doble|dribl/)) searchTerms.push("regate", "24");
    
    const allTerms = [...searchTerms, ...lowerText.split(' ').filter(w => w.length > 4)];

    const foundRules = FIBA_RULEBOOK.flatMap(chapter => chapter.articles)
      .map(art => {
        let score = 0;
        const content = art.content.toLowerCase();
        const title = art.title.toLowerCase();
        allTerms.forEach(term => {
          if (content.includes(term)) score += 2;
          if (title.includes(term)) score += 5;
        });
        return { ...art, score };
      })
      .filter(art => art.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    return foundRules.map(r => `[ARTÍCULO ${r.title}]: ${r.content}`).join('\n\n');
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    Keyboard.dismiss();

    const rulesContext = getRulesContext(inputText);

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          "model": AI_MODEL,
          "messages": [
            {
              "role": "system",
              "content": `Eres un Árbitro Principal FIBA experto en redacción de informes técnicos.
              TU REGLA ABSOLUTA: 
              1. Usa ÚNICAMENTE los artículos que te proporciono en el contexto. 
              2. Si no hay un artículo que encaje exactamente, describe la infracción según las reglas oficiales pero NO inventes números de artículos.
              3. NO inventes fechas, nombres de equipos ni lugares si el usuario no los dice.
              
              CONTEXTO LEGAL DEL REGLAMENTO LOCAL:
              ${rulesContext}
              
              ESTILO: Jurídico, formal, técnico. Párrafos claros y concisos.`
            },
            {
              "role": "user",
              "content": `Redacta el informe basado estrictamente en este relato: ${inputText}`
            }
          ]
        })
      });

      const data = await response.json();
      setReport(data.choices?.[0]?.message?.content || "No se pudo generar el texto.");
    } catch (error) {
      Alert.alert("Error", "Fallo al conectar con el servidor de informes.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- NUEVA LÓGICA DE PDF PROFESIONAL ---
  const handleDownloadPDF = async () => {
    if (!report) return;

    // Convertimos saltos de línea a párrafos HTML
    const formattedReport = report
      .split('\n')
      .map(line => line.trim() ? `<p style="text-align: justify; margin-bottom: 10px;">${line}</p>` : '<br/>')
      .join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          @page { size: A4; margin: 2.5cm; }
          body { 
            background-color: white; 
            font-family: 'Times New Roman', serif; 
            color: black; 
            font-size: 12pt; 
            line-height: 1.5;
          }
          .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 15px; margin-bottom: 30px; }
          .org-name { font-size: 14pt; font-weight: bold; text-transform: uppercase; }
          .doc-type { font-size: 11pt; letter-spacing: 2px; color: #333; margin-top: 5px; text-transform: uppercase; }
          .meta { display: flex; justify-content: space-between; font-size: 10pt; font-family: monospace; margin-bottom: 30px; }
          .subject { text-align: center; font-weight: bold; text-decoration: underline; margin-bottom: 20px; font-size: 12pt; }
          .footer { margin-top: 80px; text-align: center; width: 100%; }
          .signature-box { width: 250px; margin-left: auto; margin-right: auto; text-align: center; }
          .line { border-top: 1px solid #000; margin-bottom: 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="org-name">${OFFICIAL_DATA.organization}</div>
          <div class="doc-type">INFORME DEL ÁRBITRO PRINCIPAL</div>
        </div>
        
        <div class="meta">
          <span>REF: ${OFFICIAL_DATA.ref}</span>
          <span>FECHA: ${OFFICIAL_DATA.date}</span>
        </div>

        <div class="subject">ASUNTO: DESCRIPCIÓN Y SANCIÓN DE HECHOS</div>

        <div>
          ${formattedReport}
        </div>

        <div class="footer">
          <div class="signature-box">
            <div class="line"></div>
            <div style="font-weight: bold;">Árbitro Principal</div>
            <div style="font-size: 10pt; margin-top: 2px;">${OFFICIAL_DATA.shortName}</div>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      const { uri } = await Print.printToFileAsync({ html: htmlContent });
      await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    } catch (error) {
      Alert.alert("Error", "No se pudo crear el archivo PDF.");
    }
  };

  // --- BOTÓN DE DICTADO ---
  const handleMicPress = () => {
    inputRef.current?.focus();
    Alert.alert("Dictado por Voz", "Utiliza el botón de micrófono 🎙️ en tu teclado para dictar los hechos.");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{marginRight: 15}}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View style={styles.headerIconBox}>
          <FileText color="#ea580c" size={20} />
        </View>
        <View>
          <Text style={styles.headerTitle}>ACTA DIGITAL</Text>
          <Text style={styles.headerSubtitle}>Generador de Informes</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* INPUT CARD */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.label}>HECHOS OCURRIDOS</Text>
            
            {/* HERRAMIENTAS: MICROFONO Y BORRAR */}
            <View style={{flexDirection: 'row', gap: 10}}>
                <TouchableOpacity onPress={handleMicPress} style={styles.toolBtn}>
                    <Mic size={18} color="#0f172a" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setInputText('')} style={styles.toolBtn}>
                    <Eraser size={18} color="#ef4444" />
                </TouchableOpacity>
            </View>
          </View>
          
          <TextInput 
            ref={inputRef}
            style={styles.textArea}
            placeholder="Escribe o dicta lo sucedido..."
            multiline
            placeholderTextColor="#94a3b8"
            value={inputText}
            onChangeText={setInputText}
          />
          
          <View style={styles.cardFooter}>
            <TouchableOpacity 
              style={[styles.generateBtn, (!inputText.trim() || loading) && styles.disabled]} 
              onPress={handleGenerate}
              disabled={loading || !inputText.trim()}
            >
              {loading ? (
                <Text style={styles.btnText}>REDACTANDO...</Text>
              ) : (
                <>
                  <Text style={styles.btnText}>GENERAR TEXTO JURÍDICO</Text>
                  <Send size={14} color="#fff" style={{marginLeft: 8}}/>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* VISTA PREVIA (PAPEL) */}
        {report ? (
          <View style={styles.previewSection}>
            <View style={styles.previewHeaderRow}>
              <Text style={styles.previewLabel}>VISTA PREVIA</Text>
              {copied && (
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <CheckCircle size={12} color="#16a34a" />
                  <Text style={styles.copiedText}> Copiado</Text>
                </View>
              )}
            </View>

            <View style={styles.paper}>
              <View style={styles.paperHeader}>
                <Text style={styles.paperOrg}>{OFFICIAL_DATA.organization}</Text>
                <Text style={styles.paperSub}>INFORME DEL ÁRBITRO PRINCIPAL</Text>
              </View>
              
              <View style={styles.paperMeta}>
                <Text style={styles.paperMetaText}>REF: {OFFICIAL_DATA.ref}</Text>
                <Text style={styles.paperMetaText}>FECHA: {OFFICIAL_DATA.date}</Text>
              </View>

              <Text style={styles.paperSubject}>ASUNTO: DESCRIPCIÓN Y SANCIÓN DE HECHOS</Text>
              <Text style={styles.paperBody}>{report}</Text>

              <View style={styles.paperFooter}>
                <View style={styles.sigLine} />
                <Text style={styles.sigText}>Árbitro Principal</Text>
                <Text style={styles.cjbaText}>{OFFICIAL_DATA.shortName}</Text>
              </View>
            </View>

            <View style={styles.actionGrid}>
              <TouchableOpacity style={styles.btnSec} onPress={handleCopy}>
                <Copy size={16} color="#334155" />
                <Text style={styles.btnTextSec}>COPIAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnPri} onPress={handleDownloadPDF}>
                <Download size={16} color="#fff" />
                <Text style={styles.btnTextPri}>DESCARGAR PDF</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    paddingTop: 50, 
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderColor: '#1e293b'
  },
  headerIconBox: { 
    width: 36, 
    height: 36, 
    borderRadius: 8, 
    backgroundColor: 'rgba(234, 88, 12, 0.1)', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 10 
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  headerSubtitle: { color: '#94a3b8', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 },
  
  scrollContent: { padding: 20, paddingBottom: 50 },
  
  card: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#e2e8f0', overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, paddingBottom: 0 },
  label: { fontSize: 10, fontWeight: 'bold', color: '#94a3b8', letterSpacing: 1, textTransform: 'uppercase' },
  toolsRow: { flexDirection: 'row', gap: 10 },
  toolBtn: { padding: 5, backgroundColor: '#f1f5f9', borderRadius: 8 },
  
  textArea: { 
    padding: 15, 
    height: 120, 
    textAlignVertical: 'top', 
    fontSize: 14, 
    color: '#334155',
    backgroundColor: '#fff' 
  },
  cardFooter: { 
    backgroundColor: '#f8fafc', 
    padding: 10, 
    borderTopWidth: 1, 
    borderColor: '#f1f5f9', 
    alignItems: 'flex-end' 
  },
  generateBtn: { 
    backgroundColor: '#0f172a', 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    borderRadius: 10, 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  disabled: { opacity: 0.5 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 11 },

  previewSection: { marginTop: 30 },
  previewHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, paddingHorizontal: 5 },
  previewLabel: { fontSize: 10, fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' },
  copiedText: { fontSize: 10, color: '#16a34a', fontWeight: 'bold' },

  paper: { 
    backgroundColor: '#fff', 
    padding: 25, 
    borderRadius: 4, 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 10, 
    elevation: 3 
  },
  paperHeader: { alignItems: 'center', borderBottomWidth: 1, borderColor: '#e2e8f0', paddingBottom: 15, marginBottom: 20 },
  paperOrg: { fontSize: 12, fontWeight: '900', textTransform: 'uppercase', textAlign: 'center', marginBottom: 4 },
  paperSub: { fontSize: 10, fontWeight: '600', color: '#475569', textTransform: 'uppercase' },
  paperMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  paperMetaText: { fontSize: 9, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', color: '#64748b' },
  paperSubject: { fontSize: 11, fontWeight: 'bold', textAlign: 'center', textDecorationLine: 'underline', marginBottom: 15 },
  paperBody: { fontSize: 11, lineHeight: 18, textAlign: 'justify', color: '#0f172a' },
  paperFooter: { marginTop: 40, alignItems: 'center' },
  sigLine: { width: 120, height: 1, backgroundColor: '#0f172a', marginBottom: 5 },
  sigText: { fontSize: 10, fontWeight: 'bold' },
  cjbaText: { fontSize: 8, fontWeight: 'bold', color: '#64748b', marginTop: 2 },

  actionGrid: { flexDirection: 'row', gap: 10, marginTop: 15 },
  btnPri: { flex: 1, backgroundColor: '#ea580c', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnSec: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnTextPri: { color: '#fff', fontWeight: 'bold', fontSize: 11 },
  btnTextSec: { color: '#334155', fontWeight: 'bold', fontSize: 11 }
});