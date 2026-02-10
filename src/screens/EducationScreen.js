import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity, FlatList, Modal, Dimensions } from 'react-native';
import { Text, Card, Chip, Surface, Button, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// === 1. KİTAP VERİLERİ (GÜNCELLENMİŞ) ===
const BOOKS = [
  { 
    id: 1, 
    title: "İklimi Değiştirmek", 
    category: "Rehber", 
    author: "Hakan Kara",
    publisher: "Yeni İnsan Yayınevi",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Bireysel olarak iklim değişikliğiyle nasıl mücadele edebiliriz? Sıfır atık yaşamına geçiş, enerji tasarrufu ve sürdürülebilir yaşam için pratik bir rehber."
  },
  { 
    id: 2, 
    title: "Yeşil Yeni Düzen", 
    category: "Ekonomi", 
    author: "Jeremy Rifkin",
    publisher: "İletişim Yayınları",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Fosil yakıtların sonu ve yenilenebilir enerjiye geçişin ekonomik yol haritası. Geleceğin dünyasını anlamak isteyenler için başucu kitabı."
  },
  { 
    id: 3, 
    title: "Arıların Bildiği", 
    category: "Roman", 
    author: "Maja Lunde",
    publisher: "Delidolu",
    // SENİN SEÇTİĞİN ARI GÖRSELİ:
    image: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?w=500&auto=format&fit=crop&q=60",
    desc: "Geçmiş, bugün ve gelecek ekseninde arıların yok oluşunu ve insanlığın açlıkla imtihanını anlatan çarpıcı bir roman."
  },
];

// === 2. ÖYKÜ VERİLERİ (GÜNCELLENMİŞ) ===
const STORIES = [
  { 
    id: 1, 
    title: "Eriyen Buzullar", 
    category: "Öykü", 
    author: "Zeynep Yılmaz",
    publisher: "TÜBİTAK Yayınları",
    // SENİN SEÇTİĞİN BUZUL GÖRSELİ:
    image: "https://images.unsplash.com/photo-1599622893826-eac29bcef5a6?w=500&auto=format&fit=crop&q=80",
    desc: "Kutuptaki küçük bir ayının, eriyen buzullar nedeniyle ailesinden ayrı düşüşünü ve yeni bir yuva arayışını anlatan duygusal bir öykü."
  },
  { 
    id: 2, 
    title: "Son Ağaç", 
    category: "Bilim Kurgu", 
    author: "Mehmet Çelik",
    publisher: "Yeşil Kitaplık",
    image: "https://images.unsplash.com/photo-1458966480358-a0ac42de0a7a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Betonlaşmış bir dünyada kalan son ağacı korumaya çalışan bir grup gencin mücadelesi."
  },
  { 
    id: 3, 
    title: "Plastik Denizi", 
    category: "Araştırma", 
    author: "Dr. Elif Sönmez",
    publisher: "Bilim ve Gelecek",
    image: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Okyanuslardaki plastik kirliliğinin boyutlarını ve mikroplastiklerin besin zincirimize nasıl girdiğini anlatan çarpıcı bir araştırma dosyası."
  },
];

// === 3. FİLM VERİLERİ ===
const MOVIES = [
  { 
    id: 1, 
    title: "Gezegenimiz", 
    rating: "9.8", 
    year: "2019",
    director: "Alastair Fothergill",
    cast: "David Attenborough",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Dünyanın doğal güzelliklerini ve iklim değişikliğinin bu güzellikler üzerindeki yıkıcı etkisini gözler önüne seren ödüllü belgesel serisi."
  },
  { 
    id: 2, 
    title: "Yarın (Demain)", 
    rating: "8.9", 
    year: "2015",
    director: "Cyril Dion",
    cast: "Mélanie Laurent",
    image: "https://images.unsplash.com/photo-1535025639604-9a804c092faa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    desc: "Sadece sorunları değil, çözümleri de gösteren umut dolu bir belgesel."
  },
];

export default function EducationScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null); // 'story', 'book', 'movie'

  // Detay Açma
  const openDetail = (item, type) => {
    setSelectedItem(item);
    setModalType(type);
    setModalVisible(true);
  };

  // Kart Bileşenleri
  const renderCard = ({ item, type }) => (
    <TouchableOpacity style={styles.horizontalCard} onPress={() => openDetail(item, type)}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardOverlay}>
        
        {/* ESKİ CHIP YERİNE BU YENİ KUTUYU KULLAN */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>

        <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderMovieCard = ({ item }) => (
    <TouchableOpacity onPress={() => openDetail(item, 'movie')} activeOpacity={0.9}>
      <Surface style={styles.movieCard}>
        <Image source={{ uri: item.image }} style={styles.movieImage} />
        <View style={styles.movieInfo}>
          <Text style={styles.movieTitle}>{item.title}</Text>
          <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
            <MaterialCommunityIcons name="star" size={16} color="#fbc02d" />
            <Text style={{marginLeft: 5, color: '#666', fontWeight: 'bold'}}>{item.rating}</Text>
            <Text style={{marginLeft: 10, color: '#999'}}>• {item.year}</Text>
          </View>
          <Button mode="outlined" compact style={{marginTop: 10, borderColor: '#2e7d32'}} textColor='#2e7d32'>
            Detaylar
          </Button>
        </View>
      </Surface>
    </TouchableOpacity>
  );

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      
      {/* HEADER */}
      <View style={styles.headerContainer}>
         <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Keşfet ve Öğren</Text>
              <Text style={styles.headerSubtitle}>İklim kütüphanesine hoş geldin.</Text>
            </View>
            <MaterialCommunityIcons name="magnify" size={32} color="#1b5e20" />
         </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* === HAFTANIN ÖNERİSİ (ARTIK TIKLANABİLİR) === */}
        <Text style={styles.sectionTitle}>Haftanın Önerisi</Text>
        {/* BOOKS[0] verisini kullanarak dinamik yaptık */}
        <Card style={styles.featuredCard} onPress={() => openDetail(BOOKS[0], 'book')}>
          <Card.Cover source={{ uri: BOOKS[0].image }} style={styles.featuredImage} />
          <View style={styles.featuredContent}>
            <Text style={styles.featuredTag}>KİTAP</Text>
            <Text style={styles.featuredTitle}>{BOOKS[0].title}</Text>
            <Text style={styles.featuredDesc} numberOfLines={2}>{BOOKS[0].desc}</Text>
          </View>
        </Card>

        {/* === İKLİM ÖYKÜLERİ (SCROLL) === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>İklim Öyküleri</Text>
          <TouchableOpacity><Text style={styles.seeAll}>Tümü</Text></TouchableOpacity>
        </View>
        <FlatList
          data={STORIES}
          renderItem={({item}) => renderCard({item, type: 'story'})}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20 }}
        />

        {/* === YENİ: KİTAP ÖNERİLERİ (SCROLL) === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Kitap Önerileri</Text>
          <TouchableOpacity><Text style={styles.seeAll}>Tümü</Text></TouchableOpacity>
        </View>
        <FlatList
          data={BOOKS}
          renderItem={({item}) => renderCard({item, type: 'book'})}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20 }}
        />

        {/* === FİLMLER (LİSTE) === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Film & Belgesel</Text>
          <TouchableOpacity><Text style={styles.seeAll}>Tümü</Text></TouchableOpacity>
        </View>
        <View style={styles.movieList}>
          {MOVIES.map((item) => (
            <View key={item.id} style={{marginBottom: 15}}>
              {renderMovieCard({ item })}
            </View>
          ))}
        </View>

        <View style={{height: 80}} />
      </ScrollView>

      {/* === DETAY MODALI === */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedItem && (
              <>
                <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                   <MaterialCommunityIcons name="close" size={24} color="#333" />
                </TouchableOpacity>

                <Image source={{uri: selectedItem.image}} style={styles.modalImage} />
                
                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={styles.modalTitle}>{selectedItem.title}</Text>
                  
                  {/* Meta Etiketleri */}
                  <View style={styles.metaRow}>
                     <Chip icon="bookmark" style={{backgroundColor: '#e8f5e9'}} textStyle={{color: '#2e7d32'}}>
                       {selectedItem.category || "Belgesel"}
                     </Chip>
                     {modalType === 'movie' && (
                       <View style={{flexDirection:'row', alignItems:'center', marginLeft: 15}}>
                          <MaterialCommunityIcons name="star" size={20} color="#fbc02d" />
                          <Text style={{fontWeight:'bold', marginLeft: 5}}>{selectedItem.rating}</Text>
                       </View>
                     )}
                  </View>

                  <Divider style={{marginVertical: 15}} />

                  {/* === KİTAP ve ÖYKÜ DETAYI === */}
                  {(modalType === 'story' || modalType === 'book') && (
                    <View>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="fountain-pen-tip" size={20} color="#666" />
                        <Text style={styles.detailText}><Text style={{fontWeight:'bold'}}>Yazar:</Text> {selectedItem.author}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="domain" size={20} color="#666" />
                        <Text style={styles.detailText}><Text style={{fontWeight:'bold'}}>Yayınevi:</Text> {selectedItem.publisher}</Text>
                      </View>
                    </View>
                  )}

                  {/* === FİLM DETAYI === */}
                  {modalType === 'movie' && (
                    <View>
                      <View style={styles.detailRow}>
                         <MaterialCommunityIcons name="calendar" size={20} color="#666" />
                         <Text style={styles.detailText}><Text style={{fontWeight:'bold'}}>Yıl:</Text> {selectedItem.year}</Text>
                      </View>
                      <View style={styles.detailRow}>
                         <MaterialCommunityIcons name="movie-open" size={20} color="#666" />
                         <Text style={styles.detailText}><Text style={{fontWeight:'bold'}}>Yönetmen:</Text> {selectedItem.director}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="account-group" size={20} color="#666" />
                        <Text style={styles.detailText}><Text style={{fontWeight:'bold'}}>Kadro:</Text> {selectedItem.cast}</Text>
                      </View>
                    </View>
                  )}

                  <Divider style={{marginVertical: 15}} />

                  <Text style={styles.sectionHeaderTitle}>Özet</Text>
                  <Text style={styles.descText}>{selectedItem.desc}</Text>

                  <Button 
                    mode="contained" 
                    onPress={() => setModalVisible(false)} 
                    style={{marginTop: 20, backgroundColor: '#2e7d32'}}
                  >
                    {modalType === 'movie' ? "Fragmanı İzle" : "İncelemeye Başla"}
                  </Button>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  
  headerContainer: {
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25,
    backgroundColor: '#fff', borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
    elevation: 4, zIndex: 100, marginBottom: 10
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1b5e20' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginLeft: 20 },
  seeAll: { color: '#2e7d32', fontWeight: '600', marginRight: 20 },

  featuredCard: { marginHorizontal: 20, borderRadius: 16, elevation: 5, backgroundColor: '#fff', marginTop: 10 },
  featuredImage: { height: 180, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  featuredContent: { padding: 15 },
  featuredTag: { color: '#1565c0', fontWeight: 'bold', fontSize: 12, marginBottom: 5 },
  featuredTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  featuredDesc: { color: '#666', lineHeight: 20 },

  // Ortak Kart Stili (Kitap ve Öykü)
  horizontalCard: { width: 130, height: 200, marginRight: 15, borderRadius: 12, overflow: 'hidden', backgroundColor: '#eee' },
  cardImage: { width: '100%', height: '100%' },
  cardOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.6)', padding: 10 },
  cardTitle: { color: '#fff', fontWeight: 'bold', marginTop: 5, fontSize: 13, lineHeight: 18 },
  
  // YENİ EKLENEN STİLLER (categoryChip yerine bunları kullanıyoruz)
  categoryBadge: { 
    backgroundColor: '#2e7d32', 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 4, 
    alignSelf: 'flex-start',
    marginBottom: 4
  },
  categoryText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold'
  },
  categoryChip: { backgroundColor: '#2e7d32', height: 18, alignSelf: 'flex-start' },

  movieList: { paddingHorizontal: 20 },
  movieCard: { flexDirection: 'row', borderRadius: 12, overflow: 'hidden', backgroundColor: '#fff', elevation: 3 },
  movieImage: { width: 100, height: 120 },
  movieInfo: { flex: 1, padding: 10, justifyContent: 'center' },
  movieTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { height: height * 0.85, backgroundColor: '#fff', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20 },
  closeButton: { position: 'absolute', top: 15, right: 15, zIndex: 10, backgroundColor: '#f5f5f5', padding: 5, borderRadius: 20 },
  modalImage: { width: '100%', height: 200, borderRadius: 15, marginBottom: 15 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  detailText: { marginLeft: 10, fontSize: 14, color: '#444' },
  sectionHeaderTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#333' },
  descText: { fontSize: 14, lineHeight: 22, color: '#666' }
});