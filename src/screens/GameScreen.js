import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity, Dimensions, Modal } from 'react-native';
import { Text, Card, Button, ProgressBar, Surface, Avatar, Badge } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// OYUN LİSTESİ
const GAMES = [
  { 
    id: 1, 
    title: "Atık Ayrıştırıcı", 
    desc: "Çöpleri doğru kutulara at, doğayı temizle!", 
    xp: "+150 XP",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", 
    color: '#f57f17', // Turuncu
    levels: 12
  },
  { 
    id: 2, 
    title: "Orman Koruyucusu", 
    desc: "Kesilen ağaçların yerine yenilerini dik.", 
    xp: "+300 XP",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",    
    color: '#2e7d32', // Yeşil
    levels: 8
  },
  { 
    id: 3, 
    title: "Karbon Avcısı", 
    desc: "Şehirdeki karbon canavarlarını yakala!", 
    xp: "+500 XP",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80", 
    color: '#1565c0', // Mavi
    levels: 20
  },
];

export default function GameScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  const openGameLobby = (game) => {
    setSelectedGame(game);
    setModalVisible(true);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (Yeşil Tema - Tutarlı) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Oyun Alanı</Text>
            <Text style={styles.headerSubtitle}>Eğlen, Öğren, Dünyayı Kurtar.</Text>
          </View>
          {/* XP Chip - Yeşil üzerine uyumlu */}
          <View style={styles.xpChip}>
             <MaterialCommunityIcons name="star" size={16} color="#fbc02d" />
             <Text style={styles.xpText}>1450 XP</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* 2. İLERLEME KARTI (Hero Section) */}
        <Surface style={styles.statsCard}>
           <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom: 15}}>
              <View>
                 <Text style={{fontSize: 14, color: '#666', fontWeight:'bold'}}>MEVCUT SEVİYE</Text>
                 <Text style={{fontSize: 24, fontWeight:'bold', color: '#2e7d32'}}>Seviye 5</Text>
              </View>
              <Avatar.Icon size={48} icon="trophy" style={{backgroundColor: '#e8f5e9'}} color="#2e7d32" />
           </View>
           
           <View>
              <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom: 5}}>
                  <Text style={{fontSize:12, color:'#888'}}>İlerleme</Text>
                  <Text style={{fontSize:12, color:'#2e7d32', fontWeight:'bold'}}>%75</Text>
              </View>
              <ProgressBar progress={0.75} color="#2e7d32" style={{height: 8, borderRadius: 4, backgroundColor: '#f1f8e9'}} />
              <Text style={{fontSize: 11, color: '#999', marginTop: 8, fontStyle: 'italic'}}>
                 Sonraki seviye ödülü: "Süper Kahraman Rozeti"
              </Text>
           </View>
        </Surface>

        <Text style={styles.sectionTitle}>Aktif Görevler</Text>

        {/* 3. OYUN KARTLARI */}
        {GAMES.map((game) => (
          <TouchableOpacity key={game.id} activeOpacity={0.95} onPress={() => openGameLobby(game)}>
            <Card style={styles.gameCard}>
               {/* Görsel */}
               <Card.Cover source={{ uri: game.image }} style={styles.gameImage} />
               
               {/* İçerik */}
               <View style={styles.gameContent}>
                  <View style={{flex: 1}}>
                     <Text style={styles.gameTitle}>{game.title}</Text>
                     <Text style={styles.gameDesc}>{game.desc}</Text>
                     
                     <View style={styles.badgesRow}>
                        <View style={[styles.badge, {backgroundColor: '#e8f5e9'}]}>
                           <MaterialCommunityIcons name="layers" size={12} color="#2e7d32" />
                           <Text style={{fontSize:10, color:'#2e7d32', marginLeft:4, fontWeight:'bold'}}>{game.levels} Seviye</Text>
                        </View>
                        <View style={[styles.badge, {backgroundColor: '#fff9c4', marginLeft: 8}]}>
                           <MaterialCommunityIcons name="star" size={12} color="#f57f17" />
                           <Text style={{fontSize:10, color:'#f57f17', marginLeft:4, fontWeight:'bold'}}>{game.xp}</Text>
                        </View>
                     </View>
                  </View>
                  
                  {/* Play Butonu */}
                  <TouchableOpacity style={[styles.playButton, {backgroundColor: game.color + '15'}]}>
                      <MaterialCommunityIcons name="play" size={32} color={game.color} />
                  </TouchableOpacity>
               </View>
            </Card>
          </TouchableOpacity>
        ))}

        <View style={{height: 80}} />
      </ScrollView>

      {/* 4. OYUN LOBİSİ MODALI */}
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
                 <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                    <MaterialCommunityIcons name="close" size={24} color="#333" />
                 </TouchableOpacity>

                 <Image source={{uri: selectedGame.image}} style={styles.modalImage} />
                 
                 <Text style={styles.modalTitle}>{selectedGame.title}</Text>
                 <Text style={{fontSize:14, color:'#666', textAlign:'center', paddingHorizontal:20, marginBottom:20}}>
                    {selectedGame.desc}
                 </Text>
                 
                 <View style={styles.divider} />
                 <Text style={styles.levelTitle}>Seviye Seçiniz</Text>
                 
                 {/* Seviye Grid'i */}
                 <View style={styles.levelGrid}>
                    {[1,2,3,4,5,6].map((lvl) => {
                      const isLocked = lvl > 3;
                      return (
                        <TouchableOpacity key={lvl} style={[styles.levelBox, isLocked && styles.lockedLevel]}>
                           {isLocked ? (
                             <MaterialCommunityIcons name="lock" size={20} color="#ccc" />
                           ) : (
                             <>
                               <Text style={styles.levelText}>{lvl}</Text>
                               <View style={styles.starsRow}>
                                  <MaterialCommunityIcons name="star" size={8} color="#fbc02d" />
                                  <MaterialCommunityIcons name="star" size={8} color="#fbc02d" />
                                  <MaterialCommunityIcons name="star" size={8} color="#ddd" />
                               </View>
                             </>
                           )}
                        </TouchableOpacity>
                      )
                    })}
                 </View>

                 <Button 
                    mode="contained" 
                    onPress={() => setModalVisible(false)} 
                    style={{backgroundColor: selectedGame.color, marginTop: 25, width:'100%', borderRadius:12}}
                    contentStyle={{height: 50}}
                 >
                    OYUNA BAŞLA
                 </Button>
               </>
             )}
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  // HEADER
  headerContainer: { 
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, 
    backgroundColor: '#2e7d32', // YEŞİL
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, 
    elevation: 4, zIndex: 100 
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 5 },
  
  // XP CHIP
  xpChip: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', 
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 
  },
  xpText: { fontWeight: 'bold', marginLeft: 5, color: '#fff', fontSize: 12 },

  container: { flex: 1, padding: 20 },

  // STATS CARD
  statsCard: { padding: 20, borderRadius: 20, backgroundColor: '#fff', elevation: 3, marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15, marginLeft: 5 },

  // GAME CARD
  gameCard: { marginBottom: 20, borderRadius: 20, elevation: 4, backgroundColor: '#fff', overflow: 'hidden' },
  gameImage: { height: 150 },
  gameContent: { padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gameTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  gameDesc: { fontSize: 12, color: '#666', marginTop: 4, maxWidth: '95%' },
  
  badgesRow: { flexDirection: 'row', marginTop: 10 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  
  playButton: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },

  // MODAL STİLLERİ
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: width * 0.85, backgroundColor: '#fff', borderRadius: 24, padding: 25, alignItems: 'center', elevation: 10 },
  closeButton: { position: 'absolute', top: 15, right: 15, padding: 5, zIndex: 10 },
  modalImage: { width: 100, height: 100, borderRadius: 20, marginBottom: 15 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  divider: { width: '100%', height: 1, backgroundColor: '#eee', marginBottom: 15 },
  levelTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  
  levelGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  levelBox: { 
    width: 60, height: 60, backgroundColor: '#fff', margin: 6, borderRadius: 16, 
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#eee', elevation: 1 
  },
  lockedLevel: { backgroundColor: '#f9f9f9', borderColor: '#f0f0f0', elevation: 0 },
  levelText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  starsRow: { flexDirection: 'row', marginTop: 2 }
});