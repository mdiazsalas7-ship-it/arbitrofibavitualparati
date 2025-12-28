import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image, 
  Modal, 
  StatusBar, 
  ScrollView 
} from 'react-native';
import { ChevronLeft, X } from 'lucide-react-native';

// =====================================================================
// BASE DE DATOS DE SEÑALES (LIMPIA Y SANITIZADA)
// =====================================================================
const SIGNALS_DATA = [
  // --- A. RELOJ ---
  { id: "sig_stop", nombre: "Detener el reloj", cat: "RELOJ", img: "https://i.postimg.cc/65PJ7MBf/671c582c-b119-431c-a9da-b2604a9817a5.png", desc: "Palma abierta. Brazo derecho arriba." },
  { id: "sig_stop_foul", nombre: "Detener por falta", cat: "RELOJ", img: "https://i.postimg.cc/gj94F6pX/5ed9105b-5173-4f66-949d-40e8fa52b1f1.png", desc: "Puño cerrado. Brazo derecho arriba." },
  { id: "sig_start", nombre: "Iniciar el reloj", cat: "RELOJ", img: "https://i.postimg.cc/V6Pbz9St/1dbdb2c0-2b38-48ae-ae46-e03decf3badf.png", desc: "Cortar con la mano hacia abajo." },
  { id: "sig_reset", nombre: "Nueva cuenta (24/14)", cat: "RELOJ", img: "https://i.postimg.cc/8z3knm8M/fbbe3c89-bba1-4f64-b84b-4f7fd1ef79f2.png", desc: "Rotar la mano/dedo índice en el aire." },

  // --- B. TANTEO ---
  { id: "sig_1pt", nombre: "1 Punto", cat: "TANTEO", img: "https://i.postimg.cc/ZqJ77NH4/bf1f8293-6156-4de9-b499-918fb1d8cab2.png", desc: "Un dedo, mover la muñeca hacia abajo." },
  { id: "sig_2pt", nombre: "2 Puntos", cat: "TANTEO", img: "https://i.postimg.cc/DzW9dLyD/5f446225-5e46-4508-adcf-15ceb8876d1e.png", desc: "Dos dedos, mover la muñeca hacia abajo." },
  { id: "sig_3at", nombre: "Intento de 3 pts", cat: "TANTEO", img: "https://i.postimg.cc/JhcbFdn5/df9333dc-67f5-469d-b7ed-626484f8b4be.png", desc: "Tres dedos extendidos. Un brazo." },
  { id: "sig_3ok", nombre: "Canasta de 3 válida", cat: "TANTEO", img: "https://i.postimg.cc/JhcbFdn5/df9333dc-67f5-469d-b7ed-626484f8b4be.png", desc: "Tres dedos extendidos. Ambos brazos arriba." },
  { id: "sig_cancel", nombre: "Anular Canasta", cat: "TANTEO", img: "https://i.postimg.cc/rmhcfMLK/a996f875-853e-4d12-8821-736f62e24cf0.png", desc: "Mover los brazos en tijera sobre el pecho." },

  // --- C. ADMINISTRATIVA ---
  { id: "sig_sub", nombre: "Sustitución", cat: "ADMIN", img: "https://i.postimg.cc/PJWqK0KS/b349e91c-b1b9-4b0d-83c4-e2bd947663e5.png", desc: "Cruzar los antebrazos (X)." },
  { id: "sig_time", nombre: "Tiempo muerto", cat: "ADMIN", img: "https://i.postimg.cc/XJxFxGJp/56a32d66-90a2-4c7c-a928-12d0ee2e8833.png", desc: "Formar una T con la palma y el índice." },
  { id: "sig_beckon", nombre: "Autorización entrar", cat: "ADMIN", img: "https://i.postimg.cc/y8hnLv32/3ee49f7e-230f-4b26-a710-26b07e2befbb.png", desc: "Mano abierta, mover hacia el cuerpo." },
  { id: "sig_irs", nombre: "Revisión IRS", cat: "ADMIN", img: "https://i.postimg.cc/Y9xWn5hK/0928145c-306b-43ad-9b71-0deb155b0393.png", desc: "Rotar el dedo índice horizontalmente." },

  // --- D. VIOLACIONES ---
  { id: "sig_travel", nombre: "Pasos", cat: "VIOLACION", img: "https://i.postimg.cc/hvfMnVZ9/774a31e4-1eca-454a-ab93-d93991830895.png", desc: "Rotar los puños uno alrededor del otro." },
  { id: "sig_double", nombre: "Dobles (Regate)", cat: "VIOLACION", img: "https://i.postimg.cc/5tD8zDsd/f39ba1da-9f63-4367-aecf-26dd0f3e9ece.png", desc: "Mover las manos arriba y abajo." },
  { id: "sig_carry", nombre: "Acompañamiento", cat: "VIOLACION", img: "https://i.postimg.cc/hGWvt12r/d47fceea-a3da-44d1-a1f8-12a0f836b69b.png", desc: "Media rotación hacia adelante con la palma." },
  { id: "sig_3sec", nombre: "3 Segundos", cat: "VIOLACION", img: "https://i.postimg.cc/G2qrVn6w/5142242c-e3ad-4b1e-91ef-0d3d4b224fa4.png", desc: "Brazo extendido mostrando 3 dedos." },
  { id: "sig_5sec", nombre: "5 Segundos", cat: "VIOLACION", img: "https://i.postimg.cc/Zn3RzfNF/ac3c400e-4def-4747-bcbd-fd6e34f5da08.png", desc: "Mostrar 5 dedos." },
  { id: "sig_8sec", nombre: "8 Segundos", cat: "VIOLACION", img: "https://i.postimg.cc/kXKV05F8/5d74b58a-b453-4fd9-b43f-4f21c26ca41c.png", desc: "Mostrar 8 dedos." },
  { id: "sig_24sec", nombre: "24 Segundos", cat: "VIOLACION", img: "https://i.postimg.cc/xd09Ffgg/5799c0de-b768-4105-abbc-944d1e81d79a.png", desc: "Tocar el hombro con los dedos." },
  { id: "sig_back", nombre: "Campo atrás", cat: "VIOLACION", img: "https://i.postimg.cc/2jX3bZT4/250a50e2-78f7-4839-bed3-ba8152eddb6b.png", desc: "Mover el brazo con el índice extendido." },
  { id: "sig_foot", nombre: "Pie intencionado", cat: "VIOLACION", img: "https://i.postimg.cc/3r9mLNBV/d467e5ee-a501-4ffc-841e-a9a3d1a2c5a1.png", desc: "Señalar el pie con el dedo." },

  // --- E. FALTAS ---
  { id: "sig_hold", nombre: "Agarrar (Holding)", cat: "FALTA", img: "https://i.postimg.cc/hG6c4LK4/5080b756-a3c6-468f-8bdc-a6e7ee97281c.png", desc: "Agarrar la muñeca hacia abajo." },
  { id: "sig_block", nombre: "Bloqueo / Pantalla", cat: "FALTA", img: "https://i.postimg.cc/K8syQPkZ/b40657d1-f8ad-45c2-a857-8e74d6555822.png", desc: "Ambas manos en las caderas." },
  { id: "sig_push", nombre: "Empujar (Pushing)", cat: "FALTA", img: "https://i.postimg.cc/L8Wrjmwx/1fecb145-7235-4aa9-be32-ab5e25eea873.png", desc: "Imitar un empujón con las palmas." },
  { id: "sig_charge", nombre: "Carga (Ataque)", cat: "FALTA", img: "https://i.postimg.cc/X77hhZ0B/72c17c1d-f792-4ab3-a47c-b5cf4160b805.png", desc: "Golpear la palma abierta con el puño." },
  { id: "sig_hands", nombre: "Uso ilegal de manos", cat: "FALTA", img: "https://i.postimg.cc/gjcMf716/510af70a-f897-408e-a310-314d734fc28c.png", desc: "Golpear la muñeca." },
  { id: "sig_tech", nombre: "Falta Técnica", cat: "FALTA", img: "https://i.postimg.cc/xC1MYSTS/1ea33150-d3c3-4235-adc1-67a7ae37d97a.png", desc: "Formar una 'T' con las palmas." },
  { id: "sig_anti", nombre: "Antideportiva", cat: "FALTA", img: "https://i.postimg.cc/cJ4B13Xb/c0dbaa0c-6a64-403b-a5b6-1c106deb5c16.png", desc: "Agarrar la muñeca en alto." },
  { id: "sig_disk", nombre: "Descalificante", cat: "FALTA", img: "https://i.postimg.cc/FFJgKNgp/551b3de4-4233-4f08-bfc6-d32111c50e60.png", desc: "Dos puños cerrados arriba." },
  { id: "sig_flop", nombre: "Simulación (Flopping)", cat: "FALTA", img: "https://i.postimg.cc/VsBrzPfZ/a3b78e68-db64-4116-a700-2fa61ba65468.png", desc: "Levantar el antebrazo dos veces." },

  // --- F. TIROS LIBRES ---
  { id: "sig_1ft", nombre: "1 Tiro Libre", cat: "TIROS", img: "https://i.postimg.cc/BQzq0mKY/3748dfb9-1b78-4744-8159-00929951b731.png", desc: "Un dedo horizontal." },
  { id: "sig_2ft", nombre: "2 Tiros Libres", cat: "TIROS", img: "https://i.postimg.cc/Xqz0nvpy/6f3cf88a-4065-4672-8813-021e06405043.png", desc: "Dos dedos horizontales." },
];

const CATEGORIES = ["TODAS", "RELOJ", "TANTEO", "VIOLACION", "FALTA", "ADMIN", "TIROS"];

export default function SignalsScreen({ navigation }: any) {
  const [activeCat, setActiveCat] = useState("TODAS");
  const [selectedSignal, setSelectedSignal] = useState<any>(null);

  const filteredData = activeCat === "TODAS" 
    ? SIGNALS_DATA 
    : SIGNALS_DATA.filter(s => s.cat === activeCat);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft color="#fbbf24" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MANUAL DE SEÑALES</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* FILTROS */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.filterChip, activeCat === cat && styles.activeFilterChip]}
              onPress={() => setActiveCat(cat)}
            >
              <Text style={[styles.filterText, activeCat === cat && styles.activeFilterText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* GRILLA DE IMÁGENES */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelectedSignal(item)}>
            <Image source={{ uri: item.img }} style={styles.cardImage} resizeMode="contain" />
            <Text style={styles.cardTitle}>{item.nombre}</Text>
          </TouchableOpacity>
        )}
      />

      {/* MODAL DETALLE */}
      <Modal visible={!!selectedSignal} transparent animationType="fade" onRequestClose={() => setSelectedSignal(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedSignal(null)}>
              <X color="#fff" size={24} />
            </TouchableOpacity>
            
            {selectedSignal && (
              <>
                <View style={styles.imageContainer}>
                  <Image source={{ uri: selectedSignal.img }} style={styles.modalImage} resizeMode="contain" />
                </View>
                <Text style={styles.modalTitle}>{selectedSignal.nombre}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{selectedSignal.cat}</Text>
                </View>
                <Text style={styles.modalDesc}>{selectedSignal.desc}</Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingTop: 10 },
  
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 15 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '900', letterSpacing: 1 },
  backBtn: { padding: 5 },

  filterContainer: { marginBottom: 10, height: 50 },
  filterScroll: { paddingHorizontal: 15, alignItems: 'center' },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#1e293b', borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: '#334155' },
  activeFilterChip: { backgroundColor: '#fbbf24', borderColor: '#fbbf24' },
  filterText: { color: '#94a3b8', fontWeight: 'bold', fontSize: 12 },
  activeFilterText: { color: '#000' },

  gridContainer: { paddingHorizontal: 10, paddingBottom: 30 },
  row: { justifyContent: 'space-between' },
  card: { backgroundColor: '#1e293b', width: '48%', marginBottom: 15, borderRadius: 12, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  cardImage: { width: 100, height: 100, marginBottom: 10 },
  cardTitle: { color: '#fff', fontSize: 12, fontWeight: 'bold', textAlign: 'center' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: '#1e293b', width: '100%', borderRadius: 20, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  closeBtn: { alignSelf: 'flex-end', padding: 5 },
  imageContainer: { width: 200, height: 200, backgroundColor: '#fff', borderRadius: 100, justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 4, borderColor: '#fbbf24' },
  modalImage: { width: 140, height: 180 },
  modalTitle: { color: '#fbbf24', fontSize: 22, fontWeight: '900', textAlign: 'center', marginBottom: 10 },
  badge: { backgroundColor: '#334155', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 15 },
  badgeText: { color: '#94a3b8', fontSize: 10, fontWeight: 'bold' },
  modalDesc: { color: '#e2e8f0', fontSize: 16, textAlign: 'center', lineHeight: 24 },
});