import React, { useState, useEffect } from 'react';
import { getCities, generateRoute } from '../services/api';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Alert,
    SafeAreaView,
} from 'react-native';

const INTERESTS = [
    '🏛️ Tarih',
    '🎨 Sanat',
    '🏙️ Mimari',
    '🌿 Doğa',
    '🏺 Müzeler',
    '🍽️ Gastronomi',
];

const DURATIONS = ['2 saat', '4 saat', '6 saat', 'Tam gün'];

const INTEREST_MAP = {
    '🏛️ Tarih': 'history',
    '🎨 Sanat': 'art',
    '🏙️ Mimari': 'architecture',
    '🌿 Doğa': 'nature',
    '🏺 Müzeler': 'museum',
    '🍽️ Gastronomi': 'gastronomy',
};

const DURATION_MAP = {
    '2 saat': 120,
    '4 saat': 240,
    '6 saat': 360,
    'Tam gün': 480,
};

const CITY_COORDINATES = {
    'İstanbul': {
        latitude: 41.0082,
        longitude: 28.9784,
    },
};

export default function TripPreferencesScreen({ onBack }) {
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [selectedDuration, setSelectedDuration] = useState('4 saat');
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState('');

    useEffect(() => {
  const loadCities = async () => {
    try {
      const cityList = await getCities();
      setCities(cityList);

      if (cityList.length > 0) {
        setSelectedCity(cityList[0]);
      }
    } catch (error) {
      console.log('Şehirler alınamadı:', error.message);
    }
  };

  loadCities();
}, []);

    const toggleInterest = (interest) => {
        setSelectedInterests((current) =>
            current.includes(interest)
                ? current.filter((item) => item !== interest)
                : [...current, interest]
        );
    };

    const handleGenerateRoute = async () => {
    if (!selectedCity) {
        Alert.alert('Şehir seçilemedi', 'Lütfen bir şehir seç.');
        return;
    }

    if (selectedInterests.length === 0) {
        Alert.alert('İlgi alanı seç', 'En az bir ilgi alanı seçmelisin.');
        return;
    }

    const coordinates = CITY_COORDINATES[selectedCity];

    if (!coordinates) {
        Alert.alert('Şehir desteklenmiyor', 'Bu şehir için henüz rota oluşturulamıyor.');
        return;
    }

    const durationMinutes = DURATION_MAP[selectedDuration];
    const interests = selectedInterests.map(
        (interest) => INTEREST_MAP[interest]
    );

    try {
        const route = await generateRoute(
            coordinates.latitude,
            coordinates.longitude,
            durationMinutes,
            interests
        );

        const stopNames = route.stops
            .map((stop, index) => `${index + 1}. ${stop.name}`)
            .join('\n');

        Alert.alert(
            'Rotan hazır! 🗺️',
            `${stopNames || 'Uygun durak bulunamadı.'}\n\nToplam süre: ${route.totalDurationMinutes} dakika`
        );
    } catch (error) {
        Alert.alert('Rota oluşturulamadı', error.message);
    }
};

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Text style={styles.backText}>← Geri</Text>
                </TouchableOpacity>

                <View style={styles.headerSection}>
                    <Text style={styles.smallTitle}>PUSULENS · GEZİ PLANLAYICI</Text>

                    <Text style={styles.title}>
                        Yeni bir maceraya{'\n'}hazır mısın?
                    </Text>

                    <Text style={styles.subtitle}>
                        İlgi alanlarını ve zamanını seç, sana özel bir İstanbul rotası oluşturalım.
                    </Text>

                    <View style={styles.progressTrack}>
                        <View style={styles.progressFill} />
                    </View>

                    <Text style={styles.stepText}>01 / 02 · Gezi tercihlerin</Text>
                </View>

                <Text style={styles.sectionTitle}>Nereye gitmek istiyorsun?</Text>
                <View style={styles.cityCard}>
  {cities.length > 0 ? (
    cities.map((city) => (
      <TouchableOpacity
        key={city}
        onPress={() => setSelectedCity(city)}
        style={{ paddingVertical: 8 }}
      >
        <Text style={styles.cityText}>
          {selectedCity === city ? '●' : '○'} 📍 {city}
        </Text>
      </TouchableOpacity>
    ))
  ) : (
    <Text style={styles.cityText}>
      Şehir listesi henüz alınamadı.
    </Text>
  )}
</View>

                <Text style={styles.sectionTitle}>Neler ilgini çekiyor?</Text>
                <Text style={styles.helper}>Birden fazla seçenek işaretleyebilirsin.</Text>

                <View style={styles.interests}>
                    {INTERESTS.map((interest) => {
                        const selected = selectedInterests.includes(interest);

                        return (
                            <TouchableOpacity
                                key={interest}
                                style={[styles.chip, selected && styles.selectedChip]}
                                onPress={() => toggleInterest(interest)}
                            >
                                <Text
                                    style={[
                                        styles.chipText,
                                        selected && styles.selectedChipText,
                                    ]}
                                >
                                    {interest}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <Text style={styles.sectionTitle}>Ne kadar zamanın var?</Text>

                <View style={styles.durations}>
                    {DURATIONS.map((duration) => {
                        const selected = selectedDuration === duration;

                        return (
                            <TouchableOpacity
                                key={duration}
                                style={[styles.durationCard, selected && styles.selectedDuration]}
                                onPress={() => setSelectedDuration(duration)}
                            >
                                <Text
                                    style={[
                                        styles.durationText,
                                        selected && styles.selectedDurationText,
                                    ]}
                                >
                                    {duration}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <TouchableOpacity
                    style={styles.generateButton}
                    onPress={handleGenerateRoute}
                >
                    <Text style={styles.generateText}>Rotamı Oluştur →</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const GREEN = '#315F46';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9F5',
    },
    content: {
        paddingHorizontal: 24,
        paddingTop: 18,
        paddingBottom: 50,
    },
    backButton: {
        paddingVertical: 12,
        alignSelf: 'flex-start',
    },
    backText: {
        fontSize: 16,
        color: GREEN,
        fontWeight: '600',
    },
    smallTitle: {
        marginTop: 18,
        color: GREEN,
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 3,
    },
    title: {
        marginTop: 12,
        fontSize: 34,
        lineHeight: 41,
        fontWeight: '700',
        color: '#1D382A',
    },
    subtitle: {
        marginTop: 12,
        marginBottom: 20,
        fontSize: 15,
        lineHeight: 23,
        color: '#77877E',
    },
    sectionTitle: {
        marginTop: 28,
        marginBottom: 10,
        color: '#203D2D',
        fontSize: 18,
        fontWeight: '700',
    },
    helper: {
        color: '#819187',
        fontSize: 13,
        marginBottom: 14,
    },
    cityCard: {
        backgroundColor: '#E9EFE8',
        padding: 19,
        borderRadius: 18,
    },
    cityText: {
        color: GREEN,
        fontSize: 19,
        fontWeight: '700',
    },
    cityHint: {
        marginTop: 5,
        color: '#7B8E81',
        fontSize: 12,
    },
    interests: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        width: '48%',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#DCE5DC',
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
    },
    selectedChip: {
        backgroundColor: '#E3EEE5',
        borderColor: '#315F46',
        borderWidth: 1.5,
    },
    chipText: {
        color: '#315F46',
        fontSize: 15,
        fontWeight: '600',
        textAlign: 'center',
    },
    selectedChipText: {
        color: '#204B35',
        fontWeight: '700',
    },
    durations: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    durationCard: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#D6DFD7',
        backgroundColor: '#FFFFFF',
    },
    selectedDuration: {
        borderColor: GREEN,
        backgroundColor: '#E3EEE5',
    },
    durationText: {
        fontSize: 14,
        color: '#576E5C',
        fontWeight: '600',
    },
    selectedDurationText: {
        color: GREEN,
    },
    generateButton: {
        marginTop: 40,
        backgroundColor: GREEN,
        borderRadius: 18,
        alignItems: 'center',
        paddingVertical: 19,
    },
    generateText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    headerSection: {
        marginTop: 10,
        marginBottom: 12,
    },
    progressTrack: {
        height: 5,
        backgroundColor: '#E0E8DE',
        borderRadius: 10,
        marginTop: 24,
        overflow: 'hidden',
    },
    progressFill: {
        width: '50%',
        height: '100%',
        backgroundColor: '#315F46',
        borderRadius: 10,
    },
    stepText: {
        marginTop: 10,
        fontSize: 12,
        fontWeight: '600',
        color: '#7B8E81',
    },
});