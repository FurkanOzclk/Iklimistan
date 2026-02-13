import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { Text, Card, Button, ProgressBar, Surface, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// SEÇENEK KARTI BİLEŞENİ (Form İçindeki Şık Kutular)
const OptionCard = ({ title, icon, selected, onPress, color = '#4caf50' }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <Surface style={[styles.optionCard, selected && { backgroundColor: color, elevation: 4 }]}>
      <View style={[styles.iconContainer, selected && { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
         <MaterialCommunityIcons name={icon} size={28} color={selected ? '#fff' : color} />
      </View>
      <Text style={[styles.optionText, selected && { color: '#fff', fontWeight: 'bold' }]}>{title}</Text>
      {selected && <MaterialCommunityIcons name="check-circle" size={20} color="#fff" style={styles.checkIcon} />}
    </Surface>
  </TouchableOpacity>
);

export default function ClimateAndUsScreen({ navigation }) {
  const [screenState, setScreenState] = useState('menu'); 
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [q1, setQ1] = useState(null); 
  const [q2, setQ2] = useState(null);
  const [q3, setQ3] = useState(null);
  
  const [resultScore, setResultScore] = useState(0);
  const [worldsNeeded, setWorldsNeeded] = useState(0);
  const [loading, setLoading] = useState(false);

  const CATEGORIES = [
    { id: 'carbon', title: 'Karbon Ayak İzi', icon: 'smog', color: '#2e7d32', desc: 'Enerji ve ulaşım tercihlerinin etkisi.' },
    { id: 'water', title: 'Su Ayak İzi', icon: 'water', color: '#0288d1', desc: 'Günlük su tüketim alışkanlıkların.' },
    { id: 'plastic', title: 'Plastik & Atık', icon: 'bottle-soda', color: '#f57f17', desc: 'Atık yönetimi ve plastik kullanımın.' },
  ];

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setScreenState('form');
    setQ1(null); setQ2(null); setQ3(null);
  };

  const calculate = () => {
    if(!q1 || !q2 || !q3) {
      Alert.alert("Eksik Bilgi", "Lütfen tüm soruları cevaplayın.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      let score = 0;
      const calc = (val) => val === 'bad' ? 40 : val === 'mid' ? 20 : 5;
      score = calc(q1) + calc(q2) + calc(q3);
      const worlds = (score / 30).toFixed(1);
      setResultScore(score);
      setWorldsNeeded(worlds);
      setScreenState('result');
      setLoading(false);
    }, 1200);
  };

  const reset = () => {
    setScreenState('menu');
    setSelectedCategory(null);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (Ana Sayfa ile Aynı Stil) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>İklim ve Biz</Text>
            <Text style={styles.headerSubtitle}>
              {screenState === 'menu' ? 'Etkini ölç, değişimi başlat.' : 
               screenState === 'result' ? 'Analiz Sonucu' : 
               CATEGORIES.find(c => c.id === selectedCategory)?.title}
            </Text>
          </View>
          {/* İkon rengi tersine döndü: Beyaz Arka Plan, Yeşil İkon */}
          <Avatar.Icon size={48} icon="shoe-print" style={{ backgroundColor: '#fff' }} color="#2e7d32" />
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* === 1. MENÜ EKRANI === */}
        {screenState === 'menu' && (
          <View style={{padding: 20}}>
            
            <Text style={styles.sectionHeader}>Ayak İzi Hesaplayıcılar</Text>
            
            {CATEGORIES.map((cat) => (
              <TouchableOpacity key={cat.id} onPress={() => handleCategorySelect(cat.id)} activeOpacity={0.9}>
                <Surface style={styles.menuCard}>
                  <View style={[styles.menuIconBox, { backgroundColor: cat.color + '15' }]}>
                    <MaterialCommunityIcons name={cat.icon} size={28} color={cat.color} />
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.menuTitle}>{cat.title}</Text>
                    <Text style={styles.menuDesc}>{cat.desc}</Text>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={24} color="#ddd" />
                </Surface>
              </TouchableOpacity>
            ))}

            <Text style={[styles.sectionHeader, {marginTop: 20}]}>Keşif ve Test</Text>
            
            <View style={styles.gridContainer}>
                {/* CANLILAR BUTONU */}
                <TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Canlılar')} activeOpacity={0.9}>
                    <View style={[styles.gridIconBox, { backgroundColor: '#c2185b15' }]}>
                        <MaterialCommunityIcons name="paw" size={32} color="#c2185b" />
                    </View>
                    <Text style={styles.gridTitle}>Canlılar</Text>
                    <Text style={styles.gridDesc}>Tehlike altındaki türler</Text>
                </TouchableOpacity>

                {/* QUIZ BUTONU */}
                <TouchableOpacity style={styles.gridButton} onPress={() => navigation.navigate('Quiz')} activeOpacity={0.9}>
                    <View style={[styles.gridIconBox, { backgroundColor: '#afb42b15' }]}>
                        <MaterialCommunityIcons name="head-lightbulb" size={32} color="#afb42b" />
                    </View>
                    <Text style={styles.gridTitle}>Quiz</Text>
                    <Text style={styles.gridDesc}>Bilgini sına, puan kazan</Text>
                </TouchableOpacity>
            </View>

          </View>
        )}

        {/* === 2. FORM EKRANI (Aynı mantık, temiz stil) === */}
        {screenState === 'form' && (
          <View style={{padding: 20}}>
             {/* ... (SORULAR AYNI KALDI - KOD TASARRUFU İÇİN SADECE STİL DEĞİŞTİ) ... */}
             {selectedCategory === 'carbon' && (
              <>
                <Text style={styles.qTitle}>1. Ulaşım tercihin?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Araba" icon="car" selected={q1 === 'bad'} onPress={() => setQ1('bad')} color="#2e7d32" />
                  <OptionCard title="Otobüs" icon="bus" selected={q1 === 'mid'} onPress={() => setQ1('mid')} color="#2e7d32" />
                  <OptionCard title="Bisiklet" icon="bike" selected={q1 === 'good'} onPress={() => setQ1('good')} color="#2e7d32" />
                </View>
                <Text style={styles.qTitle}>2. Isınma türün?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Kömür" icon="fire" selected={q2 === 'bad'} onPress={() => setQ2('bad')} color="#2e7d32" />
                  <OptionCard title="Doğalgaz" icon="gas-cylinder" selected={q2 === 'mid'} onPress={() => setQ2('mid')} color="#2e7d32" />
                  <OptionCard title="Elektrik" icon="solar-power" selected={q2 === 'good'} onPress={() => setQ2('good')} color="#2e7d32" />
                </View>
                <Text style={styles.qTitle}>3. Et tüketimin?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Her Gün" icon="food-steak" selected={q3 === 'bad'} onPress={() => setQ3('bad')} color="#2e7d32" />
                  <OptionCard title="Bazen" icon="food-drumstick" selected={q3 === 'mid'} onPress={() => setQ3('mid')} color="#2e7d32" />
                  <OptionCard title="Hiç/Az" icon="leaf" selected={q3 === 'good'} onPress={() => setQ3('good')} color="#2e7d32" />
                </View>
              </>
            )}

            {/* SU SORULARI */}
            {selectedCategory === 'water' && (
              <>
                <Text style={styles.qTitle}>1. Duş süren ne kadar?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="15+ Dk" icon="shower-head" selected={q1 === 'bad'} onPress={() => setQ1('bad')} color="#0288d1" />
                  <OptionCard title="10 Dk" icon="clock-outline" selected={q1 === 'mid'} onPress={() => setQ1('mid')} color="#0288d1" />
                  <OptionCard title="5 Dk" icon="timer-sand" selected={q1 === 'good'} onPress={() => setQ1('good')} color="#0288d1" />
                </View>
                <Text style={styles.qTitle}>2. Bulaşık yıkama şeklin?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Elde" icon="water-pump" selected={q2 === 'bad'} onPress={() => setQ2('bad')} color="#0288d1" />
                  <OptionCard title="Karışık" icon="silverware-clean" selected={q2 === 'mid'} onPress={() => setQ2('mid')} color="#0288d1" />
                  <OptionCard title="Makine" icon="dishwasher" selected={q2 === 'good'} onPress={() => setQ2('good')} color="#0288d1" />
                </View>
                <Text style={styles.qTitle}>3. Diş fırçalama?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Açık" icon="water" selected={q3 === 'bad'} onPress={() => setQ3('bad')} color="#0288d1" />
                  <OptionCard title="Bazen" icon="water-off" selected={q3 === 'mid'} onPress={() => setQ3('mid')} color="#0288d1" />
                  <OptionCard title="Kapalı" icon="check-circle" selected={q3 === 'good'} onPress={() => setQ3('good')} color="#0288d1" />
                </View>
              </>
            )}

             {/* PLASTİK SORULARI */}
             {selectedCategory === 'plastic' && (
              <>
                <Text style={styles.qTitle}>1. Alışverişte poşet?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Her Sefer" icon="shopping" selected={q1 === 'bad'} onPress={() => setQ1('bad')} color="#f57f17" />
                  <OptionCard title="Bazen" icon="shopping-outline" selected={q1 === 'mid'} onPress={() => setQ1('mid')} color="#f57f17" />
                  <OptionCard title="Bez Çanta" icon="bag-personal" selected={q1 === 'good'} onPress={() => setQ1('good')} color="#f57f17" />
                </View>
                <Text style={styles.qTitle}>2. Su tüketimin?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Pet Şişe" icon="bottle-soda" selected={q2 === 'bad'} onPress={() => setQ2('bad')} color="#f57f17" />
                  <OptionCard title="Damacana" icon="cup-water" selected={q2 === 'mid'} onPress={() => setQ2('mid')} color="#f57f17" />
                  <OptionCard title="Matara" icon="cup" selected={q2 === 'good'} onPress={() => setQ2('good')} color="#f57f17" />
                </View>
                <Text style={styles.qTitle}>3. Geri dönüşüm?</Text>
                <View style={styles.optionsRow}>
                  <OptionCard title="Hayır" icon="delete" selected={q3 === 'bad'} onPress={() => setQ3('bad')} color="#f57f17" />
                  <OptionCard title="Kısmen" icon="delete-restore" selected={q3 === 'mid'} onPress={() => setQ3('mid')} color="#f57f17" />
                  <OptionCard title="Evet" icon="recycle" selected={q3 === 'good'} onPress={() => setQ3('good')} color="#f57f17" />
                </View>
              </>
            )}

            <View style={{flexDirection: 'row', marginTop: 30}}>
               <Button mode="outlined" onPress={reset} style={{flex:1, marginRight: 10, borderColor: '#ccc'}} textColor="#666">Vazgeç</Button>
               <Button 
                mode="contained" 
                onPress={calculate} 
                loading={loading}
                style={{flex:2, backgroundColor: CATEGORIES.find(c=>c.id===selectedCategory).color}}
               >
                 HESAPLA
               </Button>
            </View>
          </View>
        )}

        {/* === 3. SONUÇ EKRANI === */}
        {screenState === 'result' && (
          <View style={{padding: 20}}>
             <Surface style={[styles.resultHeroCard, { backgroundColor: worldsNeeded > 1.5 ? '#e53935' : '#43a047' }]}>
                <MaterialCommunityIcons name="earth" size={80} color="rgba(255,255,255,0.9)" />
                <Text style={styles.worldCountText}>{worldsNeeded} Dünya</Text>
                <Text style={styles.worldDescText}>
                  Herkes senin gibi yaşasaydı, bize {worldsNeeded} tane Dünya gerekirdi!
                </Text>
             </Surface>

             <Card style={styles.resultDetailsCard}>
                <Card.Content>
                   <Text style={{fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333'}}>Durum Analizi</Text>
                   <Text style={{color: '#555', lineHeight: 22}}>
                      {selectedCategory === 'carbon' && "Karbon salınımın yüksek. Atmosfere yük oluyorsun. Toplu taşıma kullanmak en hızlı çözüm."}
                      {selectedCategory === 'water' && "Su kaynaklarını olması gerekenden hızlı tüketiyorsun. Özellikle banyoda harcanan suyu azaltmalısın."}
                      {selectedCategory === 'plastic' && "Plastik atıkların doğada yüzyıllarca kalacak. Tek kullanımlık ürünleri hayatından çıkarmalısın."}
                   </Text>
                   <View style={{marginTop: 20}}>
                      <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom: 5}}>
                          <Text style={{fontSize:12, color:'#666'}}>Puanın: {resultScore}</Text>
                          <Text style={{fontSize:12, fontWeight:'bold', color: worldsNeeded > 1.5 ? "red" : "green"}}>{worldsNeeded > 1.5 ? "Kritik" : "İyi"}</Text>
                      </View>
                      <ProgressBar progress={resultScore/120} color={worldsNeeded > 1.5 ? "#e53935" : "#43a047"} style={{height: 8, borderRadius: 4}}/>
                   </View>
                </Card.Content>
             </Card>

             <Button mode="contained" onPress={reset} style={{marginTop: 20, backgroundColor: '#333'}}>
               Tekrar Hesapla
             </Button>
          </View>
        )}

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // HEADER (Ana Sayfa ile Uyumlu)
  headerContainer: { 
    paddingHorizontal: 20, paddingTop: 50, paddingBottom: 30, 
    backgroundColor: '#2e7d32', // YEŞİL ARKA PLAN
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 4, zIndex: 100 
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' }, // BEYAZ YAZI
  headerSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 5 }, // BEYAZ YAZI

  container: { flex: 1 },

  sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15, marginLeft: 5 },

  // MENÜ KARTLARI (Daha modern)
  menuCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', 
    padding: 15, marginBottom: 12, borderRadius: 16, elevation: 2 
  },
  menuIconBox: { 
    width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 
  },
  menuTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  menuDesc: { fontSize: 12, color: '#777', marginTop: 2 },

  // GRID CONTAINER (Canlılar ve Quiz için)
  gridContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  gridButton: { 
    width: '48%', backgroundColor: '#fff', borderRadius: 16, padding: 15, 
    alignItems: 'center', elevation: 2, marginBottom: 10
  },
  gridIconBox: { 
    width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 10 
  },
  gridTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  gridDesc: { fontSize: 11, color: '#666', textAlign: 'center' },

  // FORM STİLLERİ
  qTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 15 },
  optionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  optionCard: { 
    width: width * 0.28, height: 100, backgroundColor: '#fff', borderRadius: 16, 
    justifyContent: 'center', alignItems: 'center', elevation: 1, padding: 5, borderWidth: 1, borderColor: '#eee' 
  },
  iconContainer: { 
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#f5f5f5', 
    justifyContent: 'center', alignItems: 'center', marginBottom: 5 
  },
  optionText: { fontSize: 11, fontWeight: '600', color: '#555', textAlign: 'center' },
  checkIcon: { position: 'absolute', top: 5, right: 5 },

  // RESULT STİLLERİ
  resultHeroCard: { padding: 30, borderRadius: 24, alignItems: 'center', elevation: 6, marginBottom: 20 },
  worldCountText: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginTop: 10 },
  worldDescText: { color: '#fff', textAlign: 'center', marginTop: 5, fontSize: 14, opacity: 0.9 },
  resultDetailsCard: { borderRadius: 16, elevation: 2, backgroundColor: '#fff' }
});