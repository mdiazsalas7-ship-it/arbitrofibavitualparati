import React, { useState, useEffect } from 'react'; // Agregamos useEffect
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  StatusBar,
  Linking,
  Platform, 
  UIManager,
  LayoutAnimation,
  Alert
} from 'react-native';
import { 
  ArrowLeft, 
  Search, 
  BookOpen, 
  ChevronDown, 
  ChevronUp,
  ChevronRight,
  HandMetal, 
  Bookmark,
  Layers,
  FileText,
  Download
} from 'lucide-react-native';

import { FIBA_RULEBOOK } from '../data/fibaRules';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const TABS = ['REGLAMENTO', 'OBRI', 'MANUAL'];

const ExpandableArticle = ({ article }: any) => {
  const [expanded, setExpanded] = useState(false);

  if (!article) return null;

  const toggleExpand = () => {
    try {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setExpanded(!expanded);
    } catch (e) {
      setExpanded(!expanded);
    }
  };

  const handleOpenPdf = async () => {
    if (article.pdfUrl) {
      try {
        const supported = await Linking.canOpenURL(article.pdfUrl);
        if (supported) {
          await Linking.openURL(article.pdfUrl);
        } else {
          Alert.alert("Error", "No se puede abrir este enlace.");
        }
      } catch (err) {
        Alert.alert("Error", "Ocurrió un problema al intentar abrir el PDF.");
      }
    }
  };

  return (
    <View style={styles.articleContainer}>
      <TouchableOpacity onPress={toggleExpand} style={styles.articleHeader}>
        <View style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
          <View style={[styles.dot, expanded && { backgroundColor: '#fbbf24' }]} />
          <Text style={[styles.articleTitleText, expanded && { color: '#fbbf24' }]}>
            {article.title || "Artículo sin título"}
          </Text>
        </View>
        {expanded ? <ChevronUp size={16} color="#fbbf24" /> : <ChevronDown size={16} color="#64748b" />}
      </TouchableOpacity>
      
      {expanded && (
        <View style={styles.articleBody}>
          <Text style={styles.articleContentText}>
            {article.content || "Sin contenido disponible."}
          </Text>
          
          {article.pdfUrl ? (
            <TouchableOpacity style={styles.pdfButton} onPress={handleOpenPdf}>
              <Download size={18} color="#000" style={{ marginRight: 8 }} />
              <Text style={styles.pdfButtonText}>DESCARGAR PDF OFICIAL</Text>
            </TouchableOpacity>
          ) : null}

          {Array.isArray(article.keywords) && article.keywords.length > 0 && (
            <View style={styles.tagContainer}>
              {article.keywords.map((tag: string, i: number) => (
                <View key={i} style={styles.tagBadge}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

// ⚠️ CAMBIO CLAVE AQUÍ: Recibimos 'route' para leer los parámetros
export default function RulesScreen({ navigation, route }: any) {
  // Leemos el parámetro 'initialTab' si existe, si no, por defecto 'REGLAMENTO'
  const initialTab = route.params?.initialTab || 'REGLAMENTO';
  
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Efecto para cambiar la pestaña si entramos de nuevo con otro botón
  useEffect(() => {
    if (route.params?.initialTab) {
      setActiveTab(route.params.initialTab);
    }
  }, [route.params?.initialTab]);

  const getFilteredData = () => {
    if (!FIBA_RULEBOOK || !Array.isArray(FIBA_RULEBOOK)) return [];

    try {
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        return FIBA_RULEBOOK.flatMap(chapter => 
          (chapter.articles || []).filter(art => 
            (art.title || '').toLowerCase().includes(q) || 
            (art.content || '').toLowerCase().includes(q) ||
            (Array.isArray(art.keywords) && art.keywords.some((k: string) => k.includes(q)))
          ).map(art => ({ ...art, type: 'search_result', chapterTitle: chapter.title }))
        );
      }
      return FIBA_RULEBOOK.filter(chapter => (chapter.book || 'REGLAMENTO') === activeTab);
    } catch (error) {
      return [];
    }
  };

  const dataToShow = getFilteredData();

  const renderItem = ({ item }: any) => {
    if (!item) return null;

    if (item.type === 'search_result') {
      return (
        <View style={styles.cardSearchResult}>
          <View style={styles.searchResultHeader}>
            <Bookmark size={16} color="#fbbf24" />
            <Text style={styles.searchResultChapter}>{item.chapterTitle}</Text>
          </View>
          <Text style={styles.searchResultTitle}>{item.title}</Text>
          <Text style={styles.searchResultContent}>{item.content}</Text>
          
          {/* ChevronRight para indicar que se puede tocar (aunque aquí es fijo) */}
          <View style={{alignItems: 'flex-end', marginTop: 10}}>
             <ChevronRight size={16} color="#fbbf24" /> 
          </View>
        </View>
      );
    }

    return (
      <View style={styles.cardChapter}>
        <View style={styles.headerChapter}>
          <BookOpen size={18} color="#3b82f6" style={{ marginRight: 10 }} />
          <Text style={styles.titleChapter}>{item.title}</Text>
        </View>
        <View>
          {(item.articles || []).map((art: any, index: number) => (
            <ExpandableArticle key={index} article={art} />
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>BIBLIOTECA</Text>
          <Text style={styles.headerSubtitle}>Base de Datos Oficial</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.tabsRow}>
          {TABS.map(tab => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => { setActiveTab(tab); setSearchQuery(''); }}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.searchRow}>
          <Search color="#64748b" size={20} />
          <TextInput 
            style={styles.input} 
            placeholder={`Buscar en ${activeTab}...`}
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <FlatList
          data={dataToShow}
          keyExtractor={(item, index) => item.id || index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 50 }}
          
          ListHeaderComponent={
            (activeTab === 'MANUAL' && !searchQuery) ? (
              <TouchableOpacity 
                style={styles.btnSignals} 
                onPress={() => navigation.navigate('Signals')}
              >
                <View style={styles.iconSignal}>
                  <HandMetal color="#000" size={24} />
                </View>
                <View style={{flex:1}}>
                  <Text style={styles.sigTitle}>MANUAL DE SEÑALES</Text>
                  <Text style={styles.sigDesc}>Gestos Oficiales FIBA (Visual)</Text>
                </View>
                <ChevronRight color="#fbbf24" />
              </TouchableOpacity>
            ) : null
          }

          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Layers color="#334155" size={40} />
              <Text style={styles.emptyText}>
                {searchQuery ? "No se encontraron resultados" : `No hay documentos en ${activeTab}`}
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, paddingTop: 50, backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#334155' },
  backBtn: { marginRight: 15 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  headerSubtitle: { color: '#94a3b8', fontSize: 12 },
  content: { flex: 1, padding: 15 },
  tabsRow: { flexDirection: 'row', marginBottom: 15, backgroundColor: '#1e293b', borderRadius: 12, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  tabActive: { backgroundColor: '#fbbf24' },
  tabText: { color: '#94a3b8', fontSize: 11, fontWeight: 'bold' },
  tabTextActive: { color: '#000' },
  searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', paddingHorizontal: 15, borderRadius: 12, height: 50, marginBottom: 20, borderWidth: 1, borderColor: '#334155' },
  input: { flex: 1, marginLeft: 10, color: '#fff', fontSize: 16 },
  btnSignals: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', padding: 15, borderRadius: 16, marginBottom: 25, borderWidth: 1, borderColor: '#fbbf24', shadowColor: '#fbbf24', shadowOpacity: 0.1, shadowRadius: 5 },
  iconSignal: { width: 45, height: 45, backgroundColor: '#fbbf24', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  sigTitle: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  sigDesc: { color: '#94a3b8', fontSize: 12 },
  cardChapter: { backgroundColor: '#1e293b', borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#334155', overflow: 'hidden' },
  headerChapter: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#334155' },
  titleChapter: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  articleContainer: { borderBottomWidth: 1, borderBottomColor: '#334155' },
  articleHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, minHeight: 60 },
  articleTitleText: { color: '#e2e8f0', fontSize: 14, fontWeight: '600' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#3b82f6', marginRight: 10 },
  articleBody: { padding: 15, paddingTop: 5, backgroundColor: '#1e293b' },
  articleContentText: { color: '#cbd5e1', fontSize: 14, lineHeight: 24, textAlign: 'justify' },
  pdfButton: { marginTop: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fbbf24', paddingVertical: 12, borderRadius: 8 },
  pdfButtonText: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#334155' },
  tagBadge: { backgroundColor: 'rgba(59, 130, 246, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginRight: 6, marginBottom: 6, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)' },
  tagText: { color: '#60a5fa', fontSize: 10, fontWeight: 'bold' },
  cardSearchResult: { backgroundColor: '#1e293b', borderRadius: 12, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  searchResultHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  searchResultChapter: { color: '#64748b', fontSize: 10, fontWeight: 'bold', marginLeft: 8, textTransform: 'uppercase' },
  searchResultTitle: { color: '#fbbf24', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  searchResultContent: { color: '#e2e8f0', fontSize: 14, lineHeight: 20 },
  emptyState: { alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#64748b', marginTop: 10 }
});