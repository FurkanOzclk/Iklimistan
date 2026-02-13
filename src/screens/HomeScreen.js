import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Text, Card, Button, ProgressBar, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  
  const progress = 0.7; 
  const points = 1450;

  return (
    <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
      {/* YENİ HEADER TASARIMI (HESAPLA İLE AYNI) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Merhaba, Doğa Dostu!</Text>
            <Text style={styles.headerSubtitle}>Dünyayı kurtarmaya hazır mısın?</Text>
          </View>
          <Avatar.Icon size={48} icon="account" style={{ backgroundColor: '#e8f5e9', elevation: 2 }} color="#2e7d32" />
        </View>
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Gamification (Oyunlaştırma) Kartı */}
        <Card style={styles.mainCard}>
          <Card.Content>
            <View style={styles.scoreRow}>
              <MaterialCommunityIcons name="trophy" size={32} color="#fdd835" />
              <Text style={styles.scoreText}>{points} XP</Text>
            </View>
            <Text style={styles.cardTitle}>İklim Kahramanı Seviyesi</Text>
            <ProgressBar progress={progress} color="#fff" style={styles.progressBar} />
            <Text style={styles.progressText}>Bir sonraki seviyeye 50 XP kaldı!</Text>
          </Card.Content>
        </Card>

        {/* Hızlı Erişim Menüsü */}
        <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
        
        <View style={styles.grid}>
          <TouchableOpacity 
            style={[styles.gridItem, { backgroundColor: '#e8f5e9' }]}
            onPress={() => navigation.navigate('İklim ve Biz')}
          >
            <MaterialCommunityIcons name="shoe-print" size={32} color="#2e7d32" />
            <Text style={styles.gridText}>Ayak İzi{"\n"}Hesapla</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.gridItem, { backgroundColor: '#e3f2fd' }]}
            onPress={() => navigation.navigate('Oyunlar')}
          >
            <MaterialCommunityIcons name="gamepad-variant" size={32} color="#1565c0" />
            <Text style={styles.gridText}>İklim{"\n"}Oyunları</Text>
          </TouchableOpacity>

           <TouchableOpacity 
            style={[styles.gridItem, { backgroundColor: '#fff3e0' }]}
            onPress={() => navigation.navigate('Keşfet')}
          >
            <MaterialCommunityIcons name="book-open-page-variant" size={32} color="#e65100" />
            <Text style={styles.gridText}>İklim{"\n"}Öyküleri</Text>
          </TouchableOpacity>
        </View>

        {/* Günün Bilgisi Kartı */}
        <Text style={styles.sectionTitle}>Günün Bilgisi</Text>
        <Card style={styles.infoCard}>
          <Card.Cover source={{ uri: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80' }} />
          <Card.Title 
              title="Biliyor muydun?" 
              subtitle="Bir ağaç yılda ortalama 22 kg CO2 emer." 
              left={(props) => <Avatar.Icon {...props} icon="lightbulb-on" style={{backgroundColor: '#ffecb3'}} color="#f57f17" />}
          />
          <Card.Actions>
            <Button onPress={() => navigation.navigate('Keşfet')} textColor="#2e7d32">Daha Fazla Oku</Button>
          </Card.Actions>
        </Card>

        <View style={{ height: 20 }} /> 
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // HEADER STİLLERİ (HESAPLA SAYFASINDAN ALINDI)
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 60, // StatusBar boşluğu
    paddingBottom: 25,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 4, // Android gölgesi
    shadowColor: '#000', // iOS gölgesi
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 100
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1b5e20' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },

  // GÖVDE STİLLERİ
  scrollContainer: { flex: 1, padding: 16 },
  mainCard: { backgroundColor: '#2e7d32', borderRadius: 16, marginBottom: 20, elevation: 4 },
  cardTitle: { color: '#fff', fontSize: 16, marginTop: 10, fontWeight: 'bold' },
  scoreRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  scoreText: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginLeft: 10 },
  progressBar: { height: 8, borderRadius: 4, marginTop: 10, backgroundColor: 'rgba(255,255,255,0.3)' },
  progressText: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10, marginTop: 10 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  gridItem: { 
    width: '31%', 
    height: 100, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2 
  },
  gridText: { marginTop: 8, fontWeight: '600', textAlign: 'center', fontSize: 12 },
  infoCard: { borderRadius: 12, marginBottom: 20, overflow: 'hidden', backgroundColor: '#fff', elevation: 2 }
});