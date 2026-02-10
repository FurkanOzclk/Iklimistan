import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity, Dimensions, Modal } from 'react-native';
import { Text, Card, Button, ProgressBar, Surface, Avatar, Badge } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// OYUN LİSTESİ (Sanki hepsi hazır gibi)
// OYUN LİSTESİ (Güncellenmiş Görseller)
const GAMES = [
  { 
    id: 1, 
    title: "Atık Ayrıştırıcı", 
    desc: "Çöpleri doğru kutulara at, puanları topla!", 
    xp: "+150 XP",
    // Renkli Şişeler Görseli
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", 
    color: '#f57f17',
    levels: 12
  },
  { 
    id: 2, 
    title: "Orman Koruyucusu", 
    desc: "Kesilen ağaçların yerine yenilerini dik ve yangınları söndür.", 
    xp: "+300 XP",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",    
    color: '#2e7d32',
    levels: 8
  },
  { 
    id: 3, 
    title: "Karbon Avcısı", 
    desc: "Şehirdeki karbon canavarlarını yakala!", 
    xp: "+500 XP",
    // Şehir ve Trafik Görseli
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", 
    color: '#1565c0',
    levels: 20
  },
];
export default function GameScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  // Oyun Kartına Tıklayınca
  const openGameLobby = (game) => {
    setSelectedGame(game);
    setModalVisible(true);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#f0f4f7'}}>
      
      {/* HEADER */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Oyun Alanı</Text>
            <Text style={styles.headerSubtitle}>Eğlen, Öğren, Dünyayı Kurtar.</Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
             <ChipXP points="1450" />
          </View>
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* GAMIFICATION ÖZETİ */}
        <Surface style={styles.statsCard}>
           <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom: 10}}>
              <Text style={{fontWeight:'bold', color: '#555'}}>Seviye 5</Text>
              <Text style={{fontWeight:'bold', color: '#2e7d32'}}>%75</Text>
           </View>
           <ProgressBar progress={0.75} color="#2e7d32" style={{height: 10, borderRadius: 5}} />
           <Text style={{fontSize: 12, color: '#888', marginTop: 5}}>Sonraki seviye ödülü: "Süper Kahraman Rozeti"</Text>
        </Surface>

        <Text style={styles.sectionTitle}>Aktif Görevler</Text>

        {/* OYUN KARTLARI LİSTESİ */}
        {GAMES.map((game) => (
          <TouchableOpacity key={game.id} activeOpacity={0.9} onPress={() => openGameLobby(game)}>
            <Card style={styles.gameCard}>
               <Card.Cover source={{ uri: game.image }} style={styles.gameImage} />
               <View style={styles.gameContent}>
                  <View style={{flex: 1}}>
                     <Text style={styles.gameTitle}>{game.title}</Text>
                     <Text style={styles.gameDesc}>{game.desc}</Text>
                     <View style={{flexDirection: 'row', marginTop: 8}}>
                        <Badge style={{backgroundColor: game.color, paddingHorizontal: 5}}>{game.levels} Seviye</Badge>
                        <Badge style={{backgroundColor: '#fbc02d', color: '#000', marginLeft: 5}}>Ödül: {game.xp}</Badge>
                     </View>
                  </View>
                  <MaterialCommunityIcons name="play-circle" size={48} color={game.color} style={{opacity: 0.9}} />
               </View>
            </Card>
          </TouchableOpacity>
        ))}

        <View style={{height: 80}} />
      </ScrollView>

      {/* SAHTE OYUN LOBİSİ MODALI (Sanki oyun açılıyor gibi) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
             {selectedGame && (
               <>
                 <Image source={{uri: selectedGame.image}} style={styles.modalImage} />
                 <Text style={styles.modalTitle}>{selectedGame.title}</Text>
                 <Text style={{textAlign: 'center', color:'#666', marginBottom: 20}}>Seviye Seçiniz</Text>
                 
                 {/* Seviye Grid'i */}
                 <View style={styles.levelGrid}>
                    {[1,2,3,4,5,6].map((lvl) => (
                      <TouchableOpacity key={lvl} style={[styles.levelBox, lvl > 3 && styles.lockedLevel]}>
                         {lvl > 3 ? (
                           <MaterialCommunityIcons name="lock" size={24} color="#ccc" />
                         ) : (
                           <Text style={styles.levelText}>{lvl}</Text>
                         )}
                         {lvl <= 3 && (
                            <View style={styles.starsRow}>
                               <MaterialCommunityIcons name="star" size={10} color="#fbc02d" />
                               <MaterialCommunityIcons name="star" size={10} color="#fbc02d" />
                               <MaterialCommunityIcons name="star" size={10} color="#ddd" />
                            </View>
                         )}
                      </TouchableOpacity>
                    ))}
                 </View>

                 <Button mode="contained" onPress={() => setModalVisible(false)} style={{backgroundColor: selectedGame.color, marginTop: 20}}>
                    1. SEVİYEYİ BAŞLAT
                 </Button>
                 <Button onPress={() => setModalVisible(false)} style={{marginTop: 10}} textColor="#666">
                    Kapat
                 </Button>
               </>
             )}
          </View>
        </View>
      </Modal>

    </View>
  );
}

// XP Göstergesi Bileşeni
const ChipXP = ({ points }) => (
  <View style={{flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff9c4', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: '#fbc02d'}}>
     <MaterialCommunityIcons name="star" size={16} color="#fbc02d" />
     <Text style={{fontWeight: 'bold', marginLeft: 5, color: '#f57f17'}}>{points} XP</Text>
  </View>
);

const styles = StyleSheet.create({
  // HEADER
  headerContainer: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, backgroundColor: '#fff', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 4, zIndex: 100 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1b5e20' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  
  container: { flex: 1, padding: 20 },

  statsCard: { padding: 15, borderRadius: 12, backgroundColor: '#fff', elevation: 2, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },

  // GAME CARD
  gameCard: { marginBottom: 20, borderRadius: 16, elevation: 4, backgroundColor: '#fff', overflow: 'hidden' },
  gameImage: { height: 140 },
  gameContent: { padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gameTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  gameDesc: { fontSize: 12, color: '#666', marginTop: 2, maxWidth: '90%' },

  // MODAL STİLLERİ
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: width * 0.85, backgroundColor: '#fff', borderRadius: 20, padding: 20, alignItems: 'center', elevation: 5 },
  modalImage: { width: 80, height: 80, borderRadius: 20, marginBottom: 15 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  
  levelGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  levelBox: { width: 60, height: 60, backgroundColor: '#e8f5e9', margin: 5, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#c8e6c9' },
  lockedLevel: { backgroundColor: '#f5f5f5', borderColor: '#eee' },
  levelText: { fontSize: 18, fontWeight: 'bold', color: '#2e7d32' },
  starsRow: { flexDirection: 'row', marginTop: 2 }
});