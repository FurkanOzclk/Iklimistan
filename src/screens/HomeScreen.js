import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Text, Card, ProgressBar, Avatar, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// GÖREV VERİLERİ
const DAILY_MISSIONS = [
  { id: 1, title: "Plastik pipet kullanma", xp: 50, icon: "glass-cocktail-off", color: "#f57f17" },
  { id: 2, title: "Kısa mesafeyi yürü", xp: 50, icon: "walk", color: "#2e7d32" },
  { id: 3, title: "Gereksiz ışığı kapat", xp: 50, icon: "light-switch", color: "#fbc02d" },
];

export default function HomeScreen({ navigation }) {
  
  const [completedMissions, setCompletedMissions] = useState([]);
  
  // PUAN HESAPLAMA MANTIĞI
  const startPoints = 1450;
  const nextLevelPoints = 2000; // Hedef puan
  const totalPoints = startPoints + (completedMissions.length * 50);
  
  // Progress Bar yüzdesi (0.0 ile 1.0 arası)
  const progress = Math.min(totalPoints / nextLevelPoints, 1);

  const toggleMission = (id) => {
    if (completedMissions.includes(id)) {
      setCompletedMissions(completedMissions.filter(item => item !== id));
    } else {
      setCompletedMissions([...completedMissions, id]);
    }
  };

  // YENİ: Yatay Menü Butonu (Dikey Dizilim: İkon Üstte, Yazı Altta)
  const HorizontalButton = ({ title, icon, color, onPress }) => (
    <TouchableOpacity style={styles.hBtn} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.hIconBox, { backgroundColor: color + '15' }]}>
         <MaterialCommunityIcons name={icon} size={26} color={color} />
      </View>
      <Text style={styles.hBtnText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (örnek veri) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <View style={{marginTop: 10}}>
            <Text style={styles.welcomeText}>Merhaba, Doğa Dostu</Text>
            <View style={styles.locationRow}>
               <MaterialCommunityIcons name="map-marker" size={12} color="#fff" />
               <Text style={styles.locationText}>Konya • AQI: 42 (İyi)</Text>
            </View>
          </View>
          <Avatar.Icon size={42} icon="account" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} color="#fff" />
        </View>
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* 2. LEVEL & PROGRESS KARTI */}
        <Surface style={styles.statsCard}>
           <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
              <View>
                 <Text style={styles.levelTitle}>Seviye 5</Text>
                 <Text style={styles.levelSub}>İklim Kahramanı</Text>
              </View>
              <View style={styles.pointsBadge}>
                 <Text style={{fontWeight:'bold', color:'#2e7d32'}}>{totalPoints} XP</Text>
              </View>
           </View>
           
           <View style={{marginTop: 15}}>
              <ProgressBar progress={progress} color="#2e7d32" style={styles.progressBar} />
              <View style={{flexDirection:'row', justifyContent:'space-between', marginTop: 5}}>
                 <Text style={{fontSize:10, color:'#888'}}>Başlangıç</Text>
                 <Text style={{fontSize:10, color:'#2e7d32', fontWeight:'bold'}}>{nextLevelPoints - totalPoints} XP Kaldı</Text>
              </View>
           </View>
        </Surface>

        {/* 3. HIZLI ERİŞİM (YATAY SCROLL) */}
        <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
        
        {/* ScrollView ile sarmaladık ve horizontal özelliği verdik */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.horizontalMenuContainer}
          contentContainerStyle={{ paddingRight: 20 }} // Sondaki boşluk için
        >
           <HorizontalButton title="Analiz Et" icon="shoe-print" color="#2e7d32" onPress={() => navigation.navigate('İklim ve Biz')} />
           <HorizontalButton title="Kütüphane" icon="book-open-page-variant" color="#e65100" onPress={() => navigation.navigate('Keşfet')} />
           <HorizontalButton title="Oyunlar" icon="gamepad-variant" color="#1565c0" onPress={() => navigation.navigate('Oyunlar')} />
           <HorizontalButton title="Quiz" icon="head-lightbulb" color="#c2185b" onPress={() => navigation.navigate('Quiz')} />
        </ScrollView>

        {/* 4. GÜNLÜK GÖREVLER */}
        <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop: 15, marginBottom: 10}}>
           <Text style={styles.sectionTitle}>Günün Görevleri</Text>
           <Text style={{fontSize:11, color:'#888'}}>{completedMissions.length}/3 Tamamlandı</Text>
        </View>

        {DAILY_MISSIONS.map((mission) => {
          const isCompleted = completedMissions.includes(mission.id);
          return (
            <TouchableOpacity key={mission.id} onPress={() => toggleMission(mission.id)} activeOpacity={0.9}>
              <Surface style={[styles.missionCard, isCompleted && styles.missionCardCompleted]}>
                 <View style={[styles.iconBox, {backgroundColor: isCompleted ? '#eee' : mission.color + '15'}]}>
                    <MaterialCommunityIcons name={mission.icon} size={24} color={isCompleted ? '#aaa' : mission.color} />
                 </View>
                 <View style={{flex: 1, paddingHorizontal: 12}}>
                    <Text style={[styles.missionTitle, isCompleted && {textDecorationLine: 'line-through', color: '#999'}]}>{mission.title}</Text>
                    {!isCompleted && <Text style={{fontSize:10, color: mission.color, fontWeight:'bold'}}>+{mission.xp} XP</Text>}
                 </View>
                 {isCompleted ? (
                    <MaterialCommunityIcons name="check-circle" size={24} color="#4caf50" />
                 ) : (
                    <MaterialCommunityIcons name="circle-outline" size={24} color="#ddd" />
                 )}
              </Surface>
            </TouchableOpacity>
          );
        })}

        {/* 5. GÜNÜN BİLGİSİ */}
        <Text style={styles.sectionTitle}>Biliyor muydun?</Text>
        <Card style={styles.infoCard}>
          <Card.Cover source={{ uri: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }} style={{height: 140}} />
          <Card.Content style={{paddingTop: 10, paddingBottom: 5}}>
             <View style={{flexDirection:'row', alignItems:'center', marginBottom: 5}}>
                <MaterialCommunityIcons name="lightbulb-on" size={18} color="#fbc02d" />
                <Text style={{fontWeight: 'bold', fontSize: 14, marginLeft: 5, color: '#444'}}>Oksijen Kaynağı</Text>
             </View>
             <Text style={{fontSize: 12, color: '#666', lineHeight: 18}}>
                Yetişkin bir ağaç yılda ortalama 22 kg karbondioksit emer ve iki kişinin yıllık oksijen ihtiyacını karşılar.
             </Text>
          </Card.Content>
        </Card>

        <View style={{ height: 30 }} /> 
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // HEADER
  headerContainer: {
    paddingTop: 50, paddingBottom: 60,
    backgroundColor: '#2e7d32', borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
    paddingHorizontal: 25, zIndex: 0
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  welcomeText: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, opacity: 0.9 },
  locationText: { color: '#fff', fontSize: 12, marginLeft: 4 },

  scrollContainer: { flex: 1, marginTop: -40, paddingHorizontal: 20 },

  // STATS CARD
  statsCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 20, elevation: 5, marginBottom: 25,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4
  },
  levelTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  levelSub: { fontSize: 12, color: '#666' },
  pointsBadge: { backgroundColor: '#e8f5e9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  progressBar: { height: 8, borderRadius: 4, backgroundColor: '#f1f8e9' },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10, marginLeft: 2, marginTop: 5 },

  // YATAY MENÜ STİLLERİ (YENİ)
  horizontalMenuContainer: { flexDirection: 'row', marginBottom: 5, marginLeft: -5 }, // Sol padding'i dengelemek için margin
  hBtn: { 
    width: 100, // Sabit genişlik
    height: 100, // Kare form
    backgroundColor: '#fff', 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2, 
    marginBottom: 5 // Gölgenin kesilmemesi için
  },
  hIconBox: { 
    width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 
  },
  hBtnText: { fontSize: 12, fontWeight: 'bold', color: '#444' },

  // MISSION CARD
  missionCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    padding: 10, borderRadius: 12, marginBottom: 10, elevation: 1, borderLeftWidth: 3, borderLeftColor: '#f57f17'
  },
  missionCardCompleted: { backgroundColor: '#fafafa', elevation: 0, borderLeftColor: '#ddd' },
  iconBox: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  missionTitle: { fontSize: 13, fontWeight: '600', color: '#333' },

  // INFO CARD
  infoCard: { borderRadius: 16, backgroundColor: '#fff', elevation: 3, overflow: 'hidden' }
});