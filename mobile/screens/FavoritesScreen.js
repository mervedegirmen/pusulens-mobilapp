import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

const SAMPLE_FAVORITES = [
  {
    id: '1',
    name: 'Kapadokya',
    location: 'Nevşehir, Türkiye',
    category: 'Doğa & Keşif',
    image:
      'https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=800',
  },
  {
    id: '2',
    name: 'Efes Antik Kenti',
    location: 'İzmir, Türkiye',
    category: 'Tarih & Kültür',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
  },
  {
    id: '3',
    name: 'Pamukkale',
    location: 'Denizli, Türkiye',
    category: 'Doğa & Keşif',
    image:
      'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800',
  },
];

export default function FavoritesScreen({ onBack }) {
  const [favorites, setFavorites] = useState(SAMPLE_FAVORITES);

  const removeFavorite = (id) => {
    Alert.alert(
      'Favorilerim',
      'Bu yeri favorilerinden kaldırmak istiyor musun?',
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Kaldır',
          style: 'destructive',
          onPress: () => {
            setFavorites((current) =>
              current.filter((item) => item.id !== id)
            );
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Favorilerim</Text>
        <Text style={styles.headerSubtitle}>
          Keşfetmek istediğin özel yerler
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Kaydedilen Yerler</Text>
        <Text style={styles.sectionSubtitle}>
          {favorites.length} favori yer
        </Text>

        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>♡</Text>
            <Text style={styles.emptyTitle}>Henüz favorin yok</Text>
            <Text style={styles.emptyDescription}>
              Beğendiğin yerleri kaydettiğinde burada görebileceksin.
            </Text>
          </View>
        ) : (
          favorites.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.cardImage}
              />

              <View style={styles.cardBody}>
                <View style={styles.cardTop}>
                  <Text style={styles.category}>{item.category}</Text>

                  <TouchableOpacity
                    onPress={() => removeFavorite(item.id)}
                    style={styles.heartButton}
                  >
                    <Text style={styles.heart}>♥</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.placeName}>{item.name}</Text>
                <Text style={styles.location}>⌖ {item.location}</Text>
              </View>
            </View>
          ))
        )}

        <Text style={styles.footerText}>
          Her güzel yolculuk küçük bir keşifle başlar.
        </Text>
      </ScrollView>
    </View>
  );
}

const COLORS = {
  forest: '#173D32',
  cream: '#F8F5EC',
  gold: '#B49A64',
  muted: '#777E75',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  header: {
    backgroundColor: COLORS.forest,
    paddingTop: 65,
    paddingHorizontal: 24,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backText: {
    color: COLORS.white,
    fontSize: 15,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#E5E9E3',
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 55,
  },
  sectionTitle: {
    color: COLORS.forest,
    fontSize: 22,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
    marginBottom: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 175,
    backgroundColor: '#DFE5DD',
  },
  cardBody: {
    padding: 18,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  category: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: '700',
  },
  heartButton: {
    padding: 5,
  },
  heart: {
    color: '#B66C66',
    fontSize: 24,
  },
  placeName: {
    color: COLORS.forest,
    fontSize: 21,
    fontWeight: '700',
  },
  location: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 7,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 70,
  },
  emptyIcon: {
    fontSize: 60,
    color: COLORS.gold,
    marginBottom: 15,
  },
  emptyTitle: {
    color: COLORS.forest,
    fontSize: 22,
    fontWeight: '700',
  },
  emptyDescription: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  footerText: {
    textAlign: 'center',
    color: COLORS.gold,
    fontSize: 12,
    marginTop: 15,
    fontStyle: 'italic',
  },
});