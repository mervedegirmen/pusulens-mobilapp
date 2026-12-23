import React, { useState, useEffect } from 'react';
import { getSavedRoutes, deleteSavedRoute } from '../services/api';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function MyRoutesScreen({ onBack, accessToken, onViewRoute }) {
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
  if (!accessToken) return;

  const loadRoutes = async () => {
    try {
      const data = await getSavedRoutes(accessToken);
      setRoutes(data);
    } catch (error) {
      console.log('Rotalar yüklenemedi:', error);
    }
  };

  loadRoutes();
}, [accessToken]);

const handleDeleteRoute = async (id) => {
  try {
    await deleteSavedRoute(id, accessToken);
    setRoutes((prevRoutes) =>
      prevRoutes.filter((route) => route.id !== id)
    );
    Alert.alert('Başarılı', 'Rota silindi.');
  } catch (error) {
    Alert.alert('Hata', 'Rota silinemedi.');
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Rotalarım</Text>
        <Text style={styles.headerSubtitle}>
          Biriktirdiğin yolculuklar, keşfedeceğin yeni yerler
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Gezi Planlarım</Text>
        <Text style={styles.sectionSubtitle}>
          {routes.length} kayıtlı rota
        </Text>

        {routes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🗺️</Text>
            <Text style={styles.emptyTitle}>Henüz rotan yok</Text>
            <Text style={styles.emptyDescription}>
              İlk gezi rotanı oluşturduğunda burada görebileceksin.
            </Text>
          </View>
        ) : (
          routes.map((route) => (
            <View key={route.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.city}>⌖ İstanbul</Text>
              </View>

              <Text style={styles.routeTitle}>{route.name}</Text>
              <Text style={styles.duration}>
  ◷ {route.route?.totalDurationMinutes ?? 0} dakika
</Text>

              <View style={styles.divider} />

              <Text style={styles.placesLabel}>ROTA DURAKLARI</Text>

              {(route.route?.stops || []).map((place, index) => (
                <View key={`${route.id}-${index}`} style={styles.placeRow}>
                  <View style={styles.placeDot} />
                  <Text style={styles.placeText}>{place.name}</Text>
                </View>
              ))}

              <TouchableOpacity
                style={styles.detailButton}
                onPress={() => onViewRoute?.(route.route)}
              >
                <Text style={styles.detailButtonText}>
                  Rotayı İncele →
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
  style={styles.detailButton}
  onPress={() => handleDeleteRoute(route.id)}
>
  <Text style={styles.detailButtonText}>
    Rotayı Sil
  </Text>
</TouchableOpacity>
            </View>
          ))
        )}

        <Text style={styles.footerText}>
          Her rota yeni bir hikâyenin başlangıcıdır.
        </Text>
      </ScrollView>
    </View>
  );
}

const COLORS = {
  forest: '#173D32',
  cream: '#F8F5EC',
  gold: '#B49A64',
  white: '#FFFFFF',
  muted: '#777E75',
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
    alignSelf: 'flex-start',
    marginBottom: 20,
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
    lineHeight: 21,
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
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  city: {
    color: COLORS.gold,
    fontSize: 13,
    fontWeight: '700',
  },
  statusBadge: {
    backgroundColor: '#E9EFE8',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 12,
  },
  completedBadge: {
    backgroundColor: '#F4EBD7',
  },
  statusText: {
    color: COLORS.forest,
    fontSize: 11,
    fontWeight: '700',
  },
  routeTitle: {
    color: COLORS.forest,
    fontSize: 21,
    fontWeight: '700',
  },
  duration: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#EAECE7',
    marginVertical: 18,
  },
  placesLabel: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 13,
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },
  placeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.gold,
    marginRight: 11,
  },
  placeText: {
    color: COLORS.forest,
    fontSize: 14,
  },
  detailButton: {
    backgroundColor: COLORS.forest,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 14,
  },
  detailButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 70,
  },
  emptyIcon: {
    fontSize: 48,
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
    marginTop: 10,
    lineHeight: 22,
  },
  footerText: {
    textAlign: 'center',
    color: COLORS.gold,
    fontSize: 12,
    marginTop: 15,
    fontStyle: 'italic',
  },
});