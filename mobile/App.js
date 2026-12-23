import TripPreferencesScreen from './screens/TripPreferencesScreen';
import AuthScreen from './screens/AuthScreen';
import ProfileScreen from './screens/ProfileScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import MyRoutesScreen from './screens/MyRoutesScreen';
import React, { useState } from 'react';
import { getCities, getPlaces, getNearbyPlaces } from './services/api';
import RouteResultsScreen from './screens/RouteResultsScreen';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';

const COLORS = {
  green: '#315F46',
  dark: '#20392D',
  cream: '#F8F9F5',
  sage: '#E5EFE5',
  muted: '#728078',
  white: '#FFFFFF',
};

const places = [
  {
    id: 1,
    name: 'İstanbul',
    subtitle: 'Tarih ve kültür',
    image:
      'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=650&q=85',
  },
  {
    id: 2,
    name: 'Kapadokya',
    subtitle: 'Doğa ve keşif',
    image:
      'https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=650&q=85',
  },
  {
    id: 3,
    name: 'Antalya',
    subtitle: 'Deniz ve tarih',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=650&q=85',
  },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [apiPlaces, setApiPlaces] = useState([]);
  React.useEffect(() => {
  const loadPlaces = async () => {
    try {
      const placesFromApi = await getPlaces();
      setApiPlaces(placesFromApi);
    } catch (error) {
      console.log('Gezilecek yerler alınamadı:', error.message);
    }
  };

  loadPlaces();
}, []);

  const [currentScreen, setCurrentScreen] = useState('auth');
  const [generatedRoute, setGeneratedRoute] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [favoritesReturnScreen, setFavoritesReturnScreen] = useState('home');
  const [routesReturnScreen, setRoutesReturnScreen] = useState('home');
  const [routeResultsReturnScreen, setRouteResultsReturnScreen] = useState('preferences');
if (currentScreen === 'auth') {
  return (
  <AuthScreen
    onLoginSuccess={(user) => {
      setCurrentUser(user);
      setCurrentScreen('home');
    }}
  />
);
}
if (currentScreen === 'profile') {
  return (
    <ProfileScreen
      user={currentUser}
      onLogout={() => {
  setCurrentUser(null);
  setCurrentScreen('auth');
}}
      onBack={() => setCurrentScreen('home')}
      onFavorites={() => {
  setFavoritesReturnScreen('profile');
  setCurrentScreen('favorites');
}}
onRoutes={() => {
  setRoutesReturnScreen('profile');
  setCurrentScreen('routes');
}}
    />
  );
}
if (currentScreen === 'favorites') {
  return (
    <FavoritesScreen
      accessToken={currentUser?.accessToken}
      onBack={() => setCurrentScreen(favoritesReturnScreen)}
    />
  );
}
if (currentScreen === 'routes') {
  return (
    <MyRoutesScreen
      onBack={() => setCurrentScreen(routesReturnScreen)}
      accessToken={currentUser?.accessToken}
      onViewRoute={(route) => {
        setRouteResultsReturnScreen('routes');
  setGeneratedRoute(route);
  setCurrentScreen('routeResults');
}}
    />
  );
}
if (currentScreen === 'routeResults') {
  return (
    <RouteResultsScreen
      route={generatedRoute}
      accessToken={currentUser?.accessToken}
      onBack={() => setCurrentScreen(routeResultsReturnScreen)}
    />
  );
}
if (currentScreen === 'preferences') {
  return (
    <TripPreferencesScreen
      onBack={() => setCurrentScreen('home')}
      onRouteGenerated={(route) => {
  setGeneratedRoute(route);
  setCurrentScreen('routeResults');
}}
    />
  );
}
  
  const comingSoon = (feature) => {
    Alert.alert(
      'Pusulens',
      `${feature} özelliğini sonraki aşamada geliştireceğiz.`
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.cream}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topBar}>
          <View style={styles.logoRow}>
            <View style={styles.logo}>
              <Text style={styles.logoSymbol}>✦</Text>
            </View>
            <Text style={styles.logoText}>pusulens.</Text>
          </View>

          <TouchableOpacity
            style={styles.profile}
            onPress={() => setCurrentScreen('profile')}
          >
            <Text style={styles.profileText}>P</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>
            SENİN YOLCULUĞUN, SENİN ROTAN
          </Text>

          <Text style={styles.heading}>
            Dünyayı{'\n'}
            <Text style={styles.headingAccent}>
              kendi yolunla
            </Text>
            {'\n'}keşfet.
          </Text>

          <Text style={styles.subtitle}>
            Yeni yerler keşfet, sana özel gezi rotaları
            oluştur ve hikâyelerini öğren.
          </Text>
        </View>

        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1100&q=90',
          }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroShade}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>
                ✦  YAPAY ZEKÂ DESTEKLİ
              </Text>
            </View>

            <View>
              <Text style={styles.heroTitle}>
                Her yolculuk{'\n'}bir hikâye.
              </Text>
              <TouchableOpacity
                style={styles.heroButton}
                onPress={() => setCurrentScreen('preferences')}
              >
                <Text style={styles.heroButtonText}>
                  Rotanı Oluştur  →
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Nereye gitmek istersin?"
            placeholderTextColor="#929D95"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={() => comingSoon('Şehir arama')}
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => comingSoon('Şehir arama')}
          >
            <Text style={styles.searchArrow}>→</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Keşfetmeye değer
            </Text>
            <Text style={styles.sectionSubtitle}>
              Yeni hikâyelere yolculuk yap
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => comingSoon('Tüm destinasyonlar')}
          >
            <Text style={styles.seeAll}>Tümünü gör →</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.placesRow}
        >
          {places.map((place) => (
            <TouchableOpacity
              key={place.id}
              activeOpacity={0.85}
              onPress={() => comingSoon(place.name)}
            >
              <ImageBackground
                source={{ uri: place.image }}
                style={styles.placeCard}
                imageStyle={styles.placeImage}
              >
                <View style={styles.placeShade}>
                  <Text style={styles.placeName}>
                    {place.name}
                  </Text>
                  <Text style={styles.placeSubtitle}>
                    {place.subtitle}
                  </Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </ScrollView>
          <Text style={styles.sectionTitle}>
  Gezilecek Yerler
</Text>

{apiPlaces.length > 0 ? (
  apiPlaces.map((place) => (
    <View
      key={place.id}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 18,
        marginBottom: 12,
      }}
    >
      <Text
        style={{
          color: '#173D32',
          fontSize: 18,
          fontWeight: '700',
        }}
      >
        📍 {place.name}
      </Text>

      <Text
        style={{
          color: '#777E75',
          fontSize: 13,
          marginTop: 6,
        }}
      >
        {place.category}
      </Text>
    </View>
  ))
) : (
  <Text style={{ color: '#777E75', marginBottom: 18 }}>
    Henüz gezilecek yer bilgisi alınamadı.
  </Text>
)}
        <Text style={styles.sectionTitle}>
          Nasıl keşfetmek istersin?
        </Text>

        <View style={styles.quickActions}>
          {[
            { icon: '⌁', title: 'Akıllı Rota' },
            { icon: '◇', title: 'AI Rehber' },
            { icon: '◎', title: 'Yakınımda' },
          ].map((action) => (
            <TouchableOpacity
              key={action.title}
              style={styles.actionCard}
              onPress={() => comingSoon(action.title)}
            >
              <View style={styles.actionIcon}>
                <Text style={styles.actionSymbol}>
                  {action.icon}
                </Text>
              </View>
              <Text style={styles.actionTitle}>
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.aiBanner}
          onPress={() => comingSoon('Yapay zekâ rehberi')}
        >
          <View style={styles.aiSymbolBox}>
            <Text style={styles.aiSymbol}>✧</Text>
          </View>
          <View style={styles.aiCopy}>
            <Text style={styles.aiTitle}>
              Kişisel gezi rehberin hazır!
            </Text>
            <Text style={styles.aiDescription}>
              Fotoğraf çek, bulunduğun yeri keşfet.
            </Text>
          </View>
          <Text style={styles.aiArrow}>›</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { icon: '⌂', label: 'Ana Sayfa' },
          { icon: '◇', label: 'Rotalarım' },
          { icon: '✧', label: 'AI Rehber' },
          { icon: '♡', label: 'Favoriler' },
        ].map((tab, index) => (
          <TouchableOpacity
            key={tab.label}
            style={styles.navItem}
           onPress={() => {
  if (tab.label === 'Favoriler') {
    setFavoritesReturnScreen('home');
    setCurrentScreen('favorites');
  } else if (tab.label === 'Rotalarım') {
    setRoutesReturnScreen('home');
    setCurrentScreen('routes');
  } else if (index !== 0) {
    comingSoon(tab.label);
  }
}}
          >
            <Text
              style={[
                styles.navIcon,
                index === 0 && styles.navActive,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.navLabel,
                index === 0 && styles.navActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingTop: Platform.OS === 'android'
      ? StatusBar.currentHeight
      : 48,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  logo: {
    backgroundColor: COLORS.green,
    width: 37,
    height: 37,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSymbol: {
    fontSize: 24,
    color: 'white',
  },
  logoText: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -1,
    color: COLORS.dark,
  },
  profile: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: '700',
  },
  intro: {
    marginBottom: 22,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.green,
    marginBottom: 12,
  },
  heading: {
    fontFamily: 'serif',
    fontSize: 40,
    lineHeight: 46,
    color: COLORS.dark,
  },
  headingAccent: {
    color: COLORS.green,
    fontStyle: 'italic',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.muted,
    marginTop: 13,
    maxWidth: 305,
  },
  hero: {
    height: 235,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: COLORS.sage,
  },
  heroImage: {
    borderRadius: 24,
  },
  heroShade: {
    flex: 1,
    padding: 19,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15,39,30,0.36)',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.91)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
  },
  heroBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.green,
  },
  heroTitle: {
    fontFamily: 'serif',
    fontSize: 27,
    color: 'white',
    marginBottom: 12,
  },
  heroButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 19,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },
  heroButtonText: {
    color: COLORS.dark,
    fontSize: 12,
    fontWeight: '700',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 17,
    paddingHorizontal: 14,
    marginTop: 16,
    marginBottom: 31,
    height: 56,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 29,
    color: COLORS.green,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.dark,
  },
  searchButton: {
    backgroundColor: COLORS.green,
    width: 37,
    height: 37,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchArrow: {
    color: 'white',
    fontSize: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 22,
    color: COLORS.dark,
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },
  seeAll: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.green,
  },
  placesRow: {
    gap: 12,
    paddingBottom: 27,
  },
  placeCard: {
    width: 155,
    height: 180,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: COLORS.sage,
  },
  placeImage: {
    borderRadius: 18,
  },
  placeShade: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 13,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  placeName: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  placeSubtitle: {
    fontSize: 11,
    color: '#F0F0F0',
    marginTop: 3,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
    marginBottom: 22,
  },
  actionCard: {
    flex: 1,
    backgroundColor: 'white',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },
  actionIcon: {
    backgroundColor: COLORS.sage,
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 9,
  },
  actionSymbol: {
    color: COLORS.green,
    fontSize: 25,
  },
  actionTitle: {
    color: COLORS.dark,
    fontSize: 11,
    fontWeight: '600',
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.sage,
    borderRadius: 18,
    padding: 15,
    gap: 12,
  },
  aiSymbolBox: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.green,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiSymbol: {
    color: 'white',
    fontSize: 25,
  },
  aiCopy: {
    flex: 1,
  },
  aiTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.dark,
  },
  aiDescription: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },
  aiArrow: {
    fontSize: 27,
    color: COLORS.green,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    paddingTop: 13,
    paddingBottom: 13,
    borderTopWidth: 1,
    borderTopColor: '#EDF0EA',
  },
  navItem: {
    alignItems: 'center',
    minWidth: 65,
  },
  navIcon: {
    color: '#A1ADA4',
    fontSize: 23,
    marginBottom: 3,
  },
  navLabel: {
    color: '#A1ADA4',
    fontSize: 10,
  },
  navActive: {
    color: COLORS.green,
    fontWeight: '700',
  },
});
