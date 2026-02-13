import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, TouchableOpacity, FlatList, Modal, Dimensions } from 'react-native';
import { Text, Card, Chip, Surface, Button, Divider, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// === 1. KİTAP VERİLERİ ===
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
    image: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?w=500&auto=format&fit=crop&q=60",
    desc: "Geçmiş, bugün ve gelecek ekseninde arıların yok oluşunu ve insanlığın açlıkla imtihanını anlatan çarpıcı bir roman."
  },
];

// === 2. ÖYKÜ VERİLERİ ===
const STORIES = [
  { 
    id: 1, 
    title: "Eriyen Buzullar", 
    category: "Öykü", 
    author: "Zeynep Yılmaz",
    publisher: "TÜBİTAK Yayınları",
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

  const openDetail = (item, type) => {
    setSelectedItem(item);
    setModalType(type);
    setModalVisible(true);
  };

  // Yatay Kart Bileşeni (Kitap ve Öykü)
  const renderCard = ({ item, type }) => (
    <TouchableOpacity style={styles.horizontalCard} onPress={() => openDetail(item, type)} activeOpacity={0.9}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardOverlay}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  // Film Kartı Bileşeni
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
          <Button mode="outlined" compact style={{marginTop: 10, borderColor: '#2e7d32', alignSelf: 'flex-start'}} textColor='#2e7d32'>
            İncele
          </Button>
        </View>
      </Surface>
    </TouchableOpacity>
  );

  return (
    <View style={{flex: 1, backgroundColor: '#fcfcfc'}}>
      
      {/* 1. HEADER (Yeşil Tema) */}
      <View style={styles.headerContainer}>
         <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>İklim Kütüphanesi</Text>
              <Text style={styles.headerSubtitle}>Keşfet, Öğren ve Paylaş.</Text>
            </View>
            <Avatar.Icon size={48} icon="book-open-page-variant" style={{ backgroundColor: '#fff' }} color="#e65100" />
         </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* === HAFTANIN ÖNERİSİ === */}
        <Text style={styles.sectionTitle}>Haftanın Önerisi</Text>
        <TouchableOpacity activeOpacity={0.9} onPress={() => openDetail(BOOKS[0], 'book')}>
            <Surface style={styles.featuredCard}>
                <Image source={{ uri: BOOKS[0].image }} style={styles.featuredImage} />
                <View style={styles.featuredOverlay}>
                    <View style={styles.featuredBadge}>
                        <Text style={{color:'#fff', fontWeight:'bold', fontSize:10}}>KİTAP</Text>
                    </View>
                    <Text style={styles.featuredTitle}>{BOOKS[0].title}</Text>
                    <Text style={styles.featuredDesc} numberOfLines={2}>{BOOKS[0].desc}</Text>
                </View>
            </Surface>
        </TouchableOpacity>

        {/* === İKLİM ÖYKÜLERİ === */}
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

        {/* === KİTAPLAR === */}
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

        {/* === FİLMLER === */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Belgesel & Film</Text>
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
                     <View style={{backgroundColor: '#e8f5e9', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8}}>
                        <Text style={{color: '#2e7d32', fontWeight: 'bold', fontSize: 12}}>{selectedItem.category || "Belgesel"}</Text>
                     </View>
                     {modalType === 'movie' && (
                       <View style={{flexDirection:'row', alignItems:'center', marginLeft: 15}}>
                          <MaterialCommunityIcons name="star" size={18} color="#fbc02d" />
                          <Text style={{fontWeight:'bold', marginLeft: 5, color: '#444'}}>{selectedItem.rating}</Text>
                       </View>
                     )}
                  </View>

                  <Divider style={{marginVertical: 15}} />

                  {/* Detay Bilgileri */}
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
                    </View>
                  )}

                  <Divider style={{marginVertical: 15}} />

                  <Text style={styles.sectionHeaderTitle}>Özet</Text>
                  <Text style={styles.descText}>{selectedItem.desc}</Text>

                  <Button 
                    mode="contained" 
                    onPress={() => setModalVisible(false)} 
                    style={{marginTop: 20, backgroundColor: '#2e7d32', borderRadius: 10}}
                  >
                    {modalType === 'movie' ? "Fragmanı İzle" : "Okumaya Başla"}
                  </Button>
                  <View style={{height: 30}} />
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
  // HEADER
  headerContainer: { 
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 25, 
    backgroundColor: '#2e7d32', // YEŞİL
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, 
    elevation: 4, zIndex: 100, marginBottom: 10 
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 5 },
  
  container: { flex: 1 },
  
  // SECTION HEADERS
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 25, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginLeft: 20 },
  seeAll: { color: '#2e7d32', fontWeight: '600', marginRight: 20, fontSize: 12 },

  // HAFTANIN ÖNERİSİ KARTI
  featuredCard: { marginHorizontal: 20, borderRadius: 20, elevation: 4, backgroundColor: '#fff', marginTop: 10, height: 200, overflow: 'hidden' },
  featuredImage: { width: '100%', height: '100%' },
  featuredOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 15, backgroundColor: 'rgba(0,0,0,0.6)' },
  featuredBadge: { backgroundColor: '#e65100', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 5 },
  featuredTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  featuredDesc: { color: 'rgba(255,255,255,0.9)', fontSize: 12, marginTop: 2 },

  // YATAY KARTLAR
  horizontalCard: { width: 140, height: 220, marginRight: 15, borderRadius: 16, overflow: 'hidden', backgroundColor: '#eee', elevation: 2 },
  cardImage: { width: '100%', height: '100%' },
  cardOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.7)', padding: 10 },
  categoryBadge: { backgroundColor: '#2e7d32', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 4 },
  categoryText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  cardTitle: { color: '#fff', fontWeight: 'bold', fontSize: 13, lineHeight: 18 },

  // FİLM LİSTESİ
  movieList: { paddingHorizontal: 20 },
  movieCard: { flexDirection: 'row', borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff', elevation: 2 },
  movieImage: { width: 100, height: 130 },
  movieInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  movieTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },

  // MODAL
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { height: height * 0.85, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25 },
  closeButton: { position: 'absolute', top: 20, right: 20, zIndex: 10, backgroundColor: '#f5f5f5', padding: 8, borderRadius: 20 },
  modalImage: { width: '100%', height: 220, borderRadius: 20, marginBottom: 20 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  detailText: { marginLeft: 10, fontSize: 14, color: '#444' },
  sectionHeaderTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  descText: { fontSize: 15, lineHeight: 24, color: '#555' }
});