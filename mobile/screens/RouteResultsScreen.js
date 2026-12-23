import React from 'react';
import { addFavorite, saveRoute } from '../services/api';
import MapView, { Marker, Polyline } from 'react-native-maps';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

export default function RouteResultsScreen({ route, onBack, accessToken }) {
  const stops = route?.stops ?? [];
  const handleSaveRoute = async () => {
  try {
    await saveRoute('İstanbul Gezi Rotam', route, accessToken);
    Alert.alert('Başarılı', 'Rotan kaydedildi! 🗺️');
  } catch (error) {
    Alert.alert('Hata', 'Rota kaydedilemedi: ' + error.message);
  }
};
  const handleAddFavorite = async (stop) => {
  try {
    await addFavorite(stop, accessToken);
    Alert.alert('Başarılı', 'Yer favorilerine eklendi! ❤️');
  } catch (error) {
    Alert.alert('Hata', 'Favori eklenemedi: ' + error.message);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>

        <Text style={styles.smallTitle}>PUSULENS · SENİN ROTAN</Text>
        <Text style={styles.title}>Rotan hazır! 🗺️</Text>
        <Text style={styles.subtitle}>
          Sana özel oluşturulan gezi durakları
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>
            📍 {stops.length} durak
          </Text>
          <Text style={styles.summaryText}>
            ⏱️ {route?.totalDurationMinutes ?? 0} dakika
          </Text>

          <Text style={styles.summaryText}>
  🚶 Toplam yürüyüş: {route?.totalTravelMinutes ?? 0} dakika
</Text>
        </View>
        {stops.length > 0 && (
  <MapView
    style={{ height: 280, borderRadius: 18, marginBottom: 24 }}
    initialRegion={{
      latitude: stops[0].latitude,
      longitude: stops[0].longitude,
      latitudeDelta: 0.025,
      longitudeDelta: 0.025,
    }}
  >
    <Polyline
  coordinates={stops.map((stop) => ({
    latitude: stop.latitude,
    longitude: stop.longitude,
  }))}
  strokeColor="#315F46"
  strokeWidth={4}
/>
    {stops.map((stop, index) => (
      <Marker
        key={stop.placeId ?? index}
        coordinate={{
          latitude: stop.latitude,
          longitude: stop.longitude,
        }}
        title={`${index + 1}. ${stop.name}`}
        description={stop.address}
      />
    ))}
  </MapView>
)}
        <TouchableOpacity
  onPress={handleSaveRoute}
  style={{
    backgroundColor: '#315F46',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 24,
  }}
>
  <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>
    ♡ Rotayı Kaydet
  </Text>
</TouchableOpacity>
        <Text style={styles.sectionTitle}>Gezi Durakların</Text>

        {stops.map((stop, index) => (
          <View key={stop.placeId ?? index} style={styles.stopCard}>
            <Text style={styles.stopNumber}>DURAK {index + 1}</Text>
            <Text style={styles.stopName}>{stop.name}</Text>
            <TouchableOpacity onPress={() => handleAddFavorite(stop)}>
  <Text style={{ color: '#315F46', fontSize: 15, marginVertical: 10 }}>
    ♡ Favorilere Ekle
  </Text>
</TouchableOpacity>
            <Text style={styles.stopAddress}>📍 {stop.address}</Text>
            <Text style={styles.stopDuration}>
              ⏱️ Ziyaret: {stop.visitMinutes} dakika
            </Text>
            <Text style={styles.stopDuration}>
  🚶 {index === 0 ? 'Başlangıç noktasından' : 'Önceki duraktan'} yürüyüş: {stop.travelMinutesFromPrevious ?? 0} dakika
</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9F5',
  },
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  backButton: {
    marginBottom: 28,
  },
  backText: {
    color: '#315F46',
    fontSize: 16,
    fontWeight: '600',
  },
  smallTitle: {
    color: '#779083',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    color: '#173D32',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#777E75',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: '#315F46',
    borderRadius: 18,
    padding: 20,
    marginBottom: 28,
  },
  summaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 5,
  },
  sectionTitle: {
    color: '#173D32',
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 16,
  },
  stopCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  stopNumber: {
    color: '#779083',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
  },
  stopName: {
    color: '#173D32',
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 8,
  },
  stopAddress: {
    color: '#777E75',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 10,
  },
  stopDuration: {
    color: '#315F46',
    fontSize: 13,
    fontWeight: '600',
  },
});