import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Text, Card, Button, ProgressBar, Surface, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// === QUIZ VERİ HAVUZU (KATEGORİLİ) ===
const QUIZ_DATA = [
  {
    id: 'general',
    title: 'İklim 101',
    desc: 'Temel kavramlar ve sera etkisi.',
    icon: 'earth',
    color: '#2e7d32', // Yeşil
    questions: [
      {
        question: "Küresel ısınmaya en çok neden olan sera gazı hangisidir?",
        options: ["Oksijen", "Karbondioksit", "Azot", "Helyum"],
        answer: "Karbondioksit"
      },
      {
        question: "Yetişkin bir ağaç yılda ortalama kaç kg CO2 emer?",
        options: ["5 kg", "12 kg", "22 kg", "50 kg"],
        answer: "22 kg"
      },
      {
        question: "Fosil yakıtların yakılması hangisine neden OLMAZ?",
        options: ["Hava Kirliliği", "Ozon İyileşmesi", "Asit Yağmuru", "Isınma"],
        answer: "Ozon İyileşmesi"
      }
    ]
  },
  {
    id: 'ocean',
    title: 'Mavi Gezegen',
    desc: 'Okyanuslar ve su altı yaşamı.',
    icon: 'waves',
    color: '#0288d1', // Mavi
    questions: [
      {
        question: "Okyanusların CO2 emmesi sonucu hangisi oluşur?",
        options: ["Okyanus Asitleşmesi", "Tsunami", "Buzul Çağı", "Deprem"],
        answer: "Okyanus Asitleşmesi"
      },
      {
        question: "Dünyadaki oksijenin %50'den fazlasını kim üretir?",
        options: ["Yağmur Ormanları", "Fitoplanktonlar", "Çimler", "Algler"],
        answer: "Fitoplanktonlar"
      },
      {
        question: "Deniz seviyesinin yükselmesinin ana nedeni nedir?",
        options: ["Çok Yağmur", "Buzulların Erimesi", "Tsunamiler", "Gemi Trafiği"],
        answer: "Buzulların Erimesi"
      }
    ]
  },
  {
    id: 'waste',
    title: 'Sıfır Atık',
    desc: 'Geri dönüşüm ve atık yönetimi.',
    icon: 'recycle',
    color: '#f57f17', // Turuncu
    questions: [
      {
        question: "Bir plastik şişenin doğada yok olması ne kadar sürer?",
        options: ["10 Yıl", "100 Yıl", "450 Yıl", "Sonsuza dek"],
        answer: "450 Yıl"
      },
      {
        question: "Hangisi geri dönüştürülemez?",
        options: ["Cam Şişe", "Yağlı Pizza Kutusu", "Metal Kutu", "Gazete"],
        answer: "Yağlı Pizza Kutusu"
      },
      {
        question: "Elektronik atıkların (E-Atık) içindeki değerli maden hangisidir?",
        options: ["Altın", "Kömür", "Taş", "Plastik"],
        answer: "Altın"
      }
    ]
  }
];

export default function QuizScreen({ navigation }) {
  // EKRAN DURUMLARI: 'menu' | 'playing' | 'result'
  const [screenState, setScreenState] = useState('menu');
  const [activeQuiz, setActiveQuiz] = useState(null);
  
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);

  // KATEGORİ SEÇİMİ
  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setScreenState('playing');
    setCurrentQ(0);
    setScore(0);
    setSelectedOpt(null);
  };

  // CEVAP KONTROLÜ
  const handleAnswer = (option) => {
    setSelectedOpt(option);
    if (option === activeQuiz.questions[currentQ].answer) {
      setScore(score + 10);
    }
    
    setTimeout(() => {
      if (currentQ < activeQuiz.questions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOpt(null);
      } else {
        setScreenState('result');
      }
    }, 1000); // 1 saniye bekle
  };

  const goBackToMenu = () => {
    setScreenState('menu');
    setActiveQuiz(null);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (Yeşil Tema - Tutarlı Tasarım) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Bilgi Yarışması</Text>
            <Text style={styles.headerSubtitle}>
              {screenState === 'menu' ? 'Bir konu seç ve yarışmaya başla.' : 
               screenState === 'playing' ? activeQuiz.title : 'Sonuçlar'}
            </Text>
          </View>
          <Avatar.Icon size={48} icon="head-lightbulb" style={{ backgroundColor: '#fff' }} color="#fbc02d" />
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* === 1. MENÜ EKRANI (LOBİ) === */}
        {screenState === 'menu' && (
          <View style={{padding: 20}}>
            <Text style={styles.sectionTitle}>Yarışma Kategorileri</Text>
            
            {QUIZ_DATA.map((quiz) => (
              <TouchableOpacity key={quiz.id} onPress={() => startQuiz(quiz)} activeOpacity={0.9}>
                <Surface style={styles.quizCard}>
                  <View style={[styles.iconBox, { backgroundColor: quiz.color + '15' }]}>
                    <MaterialCommunityIcons name={quiz.icon} size={32} color={quiz.color} />
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.quizTitle}>{quiz.title}</Text>
                    <Text style={styles.quizDesc}>{quiz.desc}</Text>
                    <View style={styles.badgeRow}>
                       <MaterialCommunityIcons name="help-circle-outline" size={12} color="#888" />
                       <Text style={{fontSize:10, color:'#888', marginLeft:3}}>{quiz.questions.length} Soru</Text>
                    </View>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={24} color="#ddd" />
                </Surface>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* === 2. OYUN EKRANI === */}
        {screenState === 'playing' && activeQuiz && (
          <View style={{padding: 20}}>
            {/* İlerleme ve Puan */}
            <View style={{flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10}}>
              <Text style={{fontWeight: 'bold', color: '#555'}}>Soru {currentQ + 1}/{activeQuiz.questions.length}</Text>
              <Text style={{fontWeight: 'bold', color: activeQuiz.color}}>Puan: {score}</Text>
            </View>
            <ProgressBar 
                progress={(currentQ + 1) / activeQuiz.questions.length} 
                color={activeQuiz.color} 
                style={{height: 8, borderRadius: 4, marginBottom: 25, backgroundColor: '#eee'}} 
            />

            {/* Soru Kartı */}
            <Card style={styles.questionCard}>
              <Card.Content>
                <Text style={styles.questionText}>{activeQuiz.questions[currentQ].question}</Text>
              </Card.Content>
            </Card>

            {/* Seçenekler */}
            {activeQuiz.questions[currentQ].options.map((opt, index) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === activeQuiz.questions[currentQ].answer;
              
              let bgColor = '#fff';
              let borderColor = 'transparent';

              if (selectedOpt) {
                if (isCorrect) { bgColor = '#e8f5e9'; borderColor = '#4caf50'; } // Yeşil
                else if (isSelected) { bgColor = '#ffebee'; borderColor = '#ef5350'; } // Kırmızı
              }

              return (
                <TouchableOpacity key={index} disabled={selectedOpt !== null} onPress={() => handleAnswer(opt)} activeOpacity={0.8}>
                  <Surface style={[styles.optionCard, { backgroundColor: bgColor, borderColor: borderColor, borderWidth: selectedOpt ? 2 : 0 }]}>
                    <Text style={[styles.optionText, selectedOpt && isCorrect && {fontWeight:'bold', color: '#2e7d32'}]}>{opt}</Text>
                    
                    {selectedOpt && isCorrect && <MaterialCommunityIcons name="check-circle" size={24} color="#4caf50" />}
                    {selectedOpt && isSelected && !isCorrect && <MaterialCommunityIcons name="close-circle" size={24} color="#ef5350" />}
                  </Surface>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* === 3. SONUÇ EKRANI === */}
        {screenState === 'result' && (
          <View style={{padding: 20, alignItems: 'center'}}>
            <Surface style={styles.resultCard}>
                <MaterialCommunityIcons name="trophy" size={80} color="#fbc02d" />
                <Text style={styles.resultTitle}>Tebrikler!</Text>
                
                <View style={styles.scoreBadge}>
                    <Text style={styles.resultScore}>{score} XP</Text>
                    <Text style={{fontSize:12, color:'#fff'}}>Kazanıldı</Text>
                </View>

                <Text style={styles.resultMsg}>
                  {score >= 30 ? "Mükemmel! Konuya tamamen hakimsin." : "Güzel deneme! Biraz daha pratikle uzmanlaşacaksın."}
                </Text>

                <Button mode="contained" onPress={goBackToMenu} style={{marginTop: 30, backgroundColor: '#2e7d32', width: '100%', borderRadius: 12}}>
                  Kategorilere Dön
                </Button>
            </Surface>
          </View>
        )}

        <View style={{height: 50}} />
      </ScrollView>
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

  container: { flex: 1 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15, marginLeft: 5 },

  // MENU KARTLARI
  quizCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', 
    padding: 15, marginBottom: 15, borderRadius: 16, elevation: 2 
  },
  iconBox: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  quizTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  quizDesc: { fontSize: 12, color: '#666', marginTop: 2 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },

  // OYUN İÇİ
  questionCard: { marginBottom: 20, borderRadius: 20, elevation: 4, backgroundColor: '#fff', minHeight: 140, justifyContent: 'center' },
  questionText: { fontSize: 18, fontWeight: 'bold', color: '#333', textAlign: 'center', lineHeight: 28 },
  
  optionCard: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    padding: 18, marginBottom: 12, borderRadius: 16, elevation: 1 
  },
  optionText: { fontSize: 15, color: '#444', fontWeight: '500' },

  // SONUÇ
  resultCard: { 
    width: '100%', padding: 30, borderRadius: 24, alignItems: 'center', elevation: 6, backgroundColor: '#fff', marginTop: 20 
  },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', marginTop: 15 },
  scoreBadge: { 
    backgroundColor: '#2e7d32', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, 
    marginTop: 15, alignItems: 'center', width: 120 
  },
  resultScore: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  resultMsg: { textAlign: 'center', color: '#666', marginTop: 20, paddingHorizontal: 10, lineHeight: 20 }
});