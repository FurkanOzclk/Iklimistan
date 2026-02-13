import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card, Button, ProgressBar, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const QUESTIONS = [
  {
    question: "Aşağıdakilerden hangisi küresel ısınmaya en çok neden olan sera gazıdır?",
    options: ["Oksijen", "Karbondioksit", "Azot", "Helyum"],
    answer: "Karbondioksit"
  },
  {
    question: "Ortalama olarak yetişkin bir ağaç yılda kaç kg CO2 (Karbondioksit) emer?",
    options: ["5 kg", "12 kg", "22 kg", "50 kg"],
    answer: "22 kg"
  },
  {
    question: "Okyanusların aşırı miktarda karbondioksit emmesi sonucunda hangi çevresel sorun ortaya çıkar?",
    options: ["Okyanus Asitleşmesi", "Tsunami", "Buzul Çağı", "Ozon Delinmesi"],
    answer: "Okyanus Asitleşmesi"
  }
];

export default function QuizScreen({ navigation }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);

  const handleAnswer = (option) => {
    setSelectedOpt(option);
    if (option === QUESTIONS[currentQ].answer) {
      setScore(score + 10);
    }
    
    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOpt(null);
      } else {
        setShowResult(true);
      }
    }, 800);
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOpt(null);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#f0f4f7'}}>
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Bilgi Testi (Quiz)</Text>
            <Text style={styles.headerSubtitle}>İklim bilgini sına, XP kazan!</Text>
          </View>
          <MaterialCommunityIcons name="head-lightbulb" size={32} color="#fbc02d" />
        </View>
      </View>

      <View style={styles.container}>
        {!showResult ? (
          <View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10}}>
              <Text style={{fontWeight: 'bold', color: '#555'}}>Soru {currentQ + 1} / {QUESTIONS.length}</Text>
              <Text style={{fontWeight: 'bold', color: '#2e7d32'}}>Puan: {score}</Text>
            </View>
            <ProgressBar progress={(currentQ + 1) / QUESTIONS.length} color="#2e7d32" style={{height: 8, borderRadius: 4, marginBottom: 20}} />

            <Card style={styles.questionCard}>
              <Card.Content>
                <Text style={styles.questionText}>{QUESTIONS[currentQ].question}</Text>
              </Card.Content>
            </Card>

            {QUESTIONS[currentQ].options.map((opt, index) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === QUESTIONS[currentQ].answer;
              
              let bgColor = '#fff';
              if (selectedOpt) {
                if (isCorrect) bgColor = '#c8e6c9'; // Doğruysa Yeşil
                else if (isSelected) bgColor = '#ffcdd2'; // Yanlış seçildiyse Kırmızı
              }

              return (
                <TouchableOpacity key={index} disabled={selectedOpt !== null} onPress={() => handleAnswer(opt)}>
                  <Surface style={[styles.optionCard, { backgroundColor: bgColor }]}>
                    <Text style={styles.optionText}>{opt}</Text>
                    {selectedOpt && isCorrect && <MaterialCommunityIcons name="check-circle" size={24} color="#2e7d32" />}
                    {selectedOpt && isSelected && !isCorrect && <MaterialCommunityIcons name="close-circle" size={24} color="#c62828" />}
                  </Surface>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <Surface style={styles.resultCard}>
            <MaterialCommunityIcons name="trophy" size={80} color="#fbc02d" />
            <Text style={styles.resultTitle}>Quiz Tamamlandı!</Text>
            <Text style={styles.resultScore}>Kazanılan XP: {score}</Text>
            <Text style={{textAlign: 'center', color: '#666', marginTop: 10, paddingHorizontal: 20}}>
              {score === 30 ? "Harika! İklim konusunda tam bir uzmansın." : "Biraz daha pratik yaparak iklim kahramanı olabilirsin!"}
            </Text>
            <Button mode="contained" onPress={restartQuiz} style={{marginTop: 30, backgroundColor: '#2e7d32', width: '80%'}}>
              Tekrar Çöz
            </Button>
            <Button mode="outlined" onPress={() => navigation.navigate('Ana Sayfa')} style={{marginTop: 10, width: '80%', borderColor: '#2e7d32'}} textColor="#2e7d32">
              Ana Sayfaya Dön
            </Button>
          </Surface>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, backgroundColor: '#fff', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 4, marginBottom: 20 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1b5e20' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  container: { flex: 1, paddingHorizontal: 20 },
  questionCard: { marginBottom: 20, borderRadius: 16, elevation: 2, backgroundColor: '#fff', minHeight: 120, justifyContent: 'center' },
  questionText: { fontSize: 18, fontWeight: 'bold', color: '#333', textAlign: 'center', lineHeight: 26 },
  optionCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, marginBottom: 15, borderRadius: 12, elevation: 1 },
  optionText: { fontSize: 16, color: '#444', fontWeight: '500' },
  resultCard: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 40, elevation: 4 },
  resultTitle: { fontSize: 26, fontWeight: 'bold', color: '#333', marginTop: 20 },
  resultScore: { fontSize: 20, fontWeight: 'bold', color: '#2e7d32', marginTop: 10 }
});