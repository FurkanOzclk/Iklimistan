import React from 'react';
import { View, ScrollView, StyleSheet, Image, Dimensions } from 'react-native';
import { Text, Card, Chip, Surface, Divider, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SPECIES = [
  {
    id: 1,
    name: "Kutup Ayısı",
    type: "Hayvan",
    status: "Kritik Tehlikede",
    statusColor: "#d32f2f", // Kırmızı
    image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=500&auto=format&fit=crop&q=80",
    desc: "Eriyen deniz buzulları nedeniyle avlanma alanları hızla daralıyor. Yaşam alanlarının yok olması en büyük tehdit."
  },
  {
    id: 2,
    name: "Caretta Caretta",
    type: "Hayvan",
    status: "Tehlike Altında",
    statusColor: "#f57c00", // Turuncu
    image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=500&auto=format&fit=crop&q=80",
    desc: "Artan kum sıcaklıkları, yumurtadan çıkan yavruların cinsiyet dengesini bozuyor ve deniz seviyesinin yükselmesi yuvaları yok ediyor."
  },
  {
    id: 3,
    name: "Anadolu Glayölü",
    type: "Endemik Bitki",
    status: "Hassas",
    statusColor: "#fbc02d", // Sarı
    image: "https://images.unsplash.com/photo-1558293842-c0fd3db86157?w=500&auto=format&fit=crop&q=80",
    desc: "Sadece Türkiye'nin Akdeniz bölgesinde yetişen bu tür, kuraklık ve düzensiz yağış rejimleri nedeniyle yok olma tehlikesiyle karşı karşıya."
  }
];

export default function LivingThingsScreen() {
  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (Yeşil Tema - Diğer sayfalarla uyumlu) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>İklim ve Canlılar</Text>
            <Text style={styles.headerSubtitle}>Kayıp giden doğal mirasımız.</Text>
          </View>
          <Avatar.Icon size={48} icon="paw" style={{ backgroundColor: '#fff' }} color="#2e7d32" />
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Giriş Bilgi Kartı */}
        <Surface style={styles.introCard}>
           <MaterialCommunityIcons name="alert-decagram" size={24} color="#fff" style={{marginRight: 10}} />
           <Text style={styles.introText}>
             İklim değişikliği sadece insanları değil, gezegenimizi paylaştığımız diğer canlıları da doğrudan tehdit ediyor.
           </Text>
        </Surface>

        {SPECIES.map((item) => (
          <Card key={item.id} style={styles.card}>
            <Card.Cover source={{ uri: item.image }} style={styles.cardImage} />
            <Card.Content style={{paddingTop: 15}}>
              
              {/* Başlık ve Durum Etiketi */}
              <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 5}}>
                <Text style={styles.title}>{item.name}</Text>
                <View style={[styles.statusBadge, {backgroundColor: item.statusColor + '15'}]}>
                    <Text style={{color: item.statusColor, fontWeight: 'bold', fontSize: 11}}>{item.status}</Text>
                </View>
              </View>

              {/* Tür Bilgisi */}
              <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 12}}>
                <MaterialCommunityIcons name={item.type === "Hayvan" ? "paw" : "leaf"} size={14} color="#888" />
                <Text style={{marginLeft: 5, color: '#888', fontSize: 12, fontWeight: '600'}}>{item.type}</Text>
              </View>

              <Divider style={{marginBottom: 12, backgroundColor: '#eee'}} />
              
              {/* Açıklama */}
              <Text style={styles.desc}>{item.desc}</Text>
            </Card.Content>
          </Card>
        ))}
        
        <View style={{height: 50}} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // HEADER STİLLERİ
  headerContainer: { 
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, 
    backgroundColor: '#2e7d32', // Yeşil Arka Plan
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, 
    elevation: 4, zIndex: 100, marginBottom: 20 
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 5 },

  container: { flex: 1, paddingHorizontal: 20 },

  // GİRİŞ KARTI
  introCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#e53935', 
    padding: 15, borderRadius: 12, marginBottom: 20, elevation: 2
  },
  introText: { color: '#fff', fontSize: 13, lineHeight: 18, flex: 1, fontWeight: '500' },

  // CANLI KARTI
  card: { marginBottom: 20, borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff', elevation: 3 },
  cardImage: { height: 180 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#333', flex: 1 },
  
  // ÖZEL ROZET (Chip yerine View kullandık, daha şık)
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },

  desc: { fontSize: 14, lineHeight: 22, color: '#555' }
});