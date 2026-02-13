import React from 'react';
import { View, ScrollView, StyleSheet, Image, Dimensions } from 'react-native';
import { Text, Card, Chip, Surface, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SPECIES = [
  {
    id: 1,
    name: "Kutup Ayısı",
    type: "Hayvan",
    status: "Kritik Tehlikede",
    statusColor: "#d32f2f",
    image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=500&auto=format&fit=crop&q=80",
    desc: "Eriyen deniz buzulları nedeniyle avlanma alanları hızla daralıyor. Yaşam alanlarının yok olması en büyük tehdit."
  },
  {
    id: 2,
    name: "Caretta Caretta",
    type: "Hayvan",
    status: "Tehlike Altında",
    statusColor: "#f57c00",
    image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=500&auto=format&fit=crop&q=80",
    desc: "Artan kum sıcaklıkları, yumurtadan çıkan yavruların cinsiyet dengesini bozuyor ve deniz seviyesinin yükselmesi yuvaları yok ediyor."
  },
  {
    id: 3,
    name: "Anadolu Glayölü",
    type: "Endemik Bitki",
    status: "Hassas",
    statusColor: "#fbc02d",
    image: "https://images.unsplash.com/photo-1558293842-c0fd3db86157?w=500&auto=format&fit=crop&q=80",
    desc: "Sadece Türkiye'nin Akdeniz bölgesinde yetişen bu tür, kuraklık ve düzensiz yağış rejimleri nedeniyle yok olma tehlikesiyle karşı karşıya."
  }
];

export default function LivingThingsScreen() {
  return (
    <View style={{flex: 1, backgroundColor: '#f0f4f7'}}>
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>İklim ve Canlılar</Text>
            <Text style={styles.headerSubtitle}>Kayıp giden doğal mirasımız.</Text>
          </View>
          <MaterialCommunityIcons name="paw" size={32} color="#1b5e20" />
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={{fontSize: 16, color: '#555', marginBottom: 15, paddingHorizontal: 5}}>
          İklim değişikliği sadece insanları değil, gezegenimizi paylaştığımız diğer canlıları da doğrudan tehdit ediyor.
        </Text>

        {SPECIES.map((item) => (
          <Card key={item.id} style={styles.card}>
            <Card.Cover source={{ uri: item.image }} style={{height: 180}} />
            <Card.Content style={{paddingTop: 15}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                <Text style={styles.title}>{item.name}</Text>
                <Chip icon="alert-circle-outline" style={{backgroundColor: `${item.statusColor}20`}} textStyle={{color: item.statusColor, fontWeight: 'bold'}}>
                  {item.status}
                </Chip>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 10}}>
                <MaterialCommunityIcons name={item.type === "Hayvan" ? "paw" : "leaf"} size={16} color="#666" />
                <Text style={{marginLeft: 5, color: '#666', fontWeight: 'bold'}}>{item.type}</Text>
              </View>
              <Divider style={{marginBottom: 10}} />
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
  headerContainer: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, backgroundColor: '#fff', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 4, zIndex: 100, marginBottom: 10 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1b5e20' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  container: { flex: 1, paddingHorizontal: 15 },
  card: { marginBottom: 20, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff', elevation: 3 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  desc: { fontSize: 14, lineHeight: 22, color: '#555' }
});