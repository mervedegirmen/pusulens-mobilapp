import React, { useState } from 'react';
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

export default function TripPreferencesScreen({ onBack }) {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState('4 saat');

  const toggleInterest = (interest) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const handleGenerateRoute = () => {
    if (selectedInterests.length === 0) {
      Alert.alert('İlgi alanı seç', 'En az bir ilgi alanı seçmelisin.');
      return;
    }

    Alert.alert(
      'Tercihlerin kaydedildi!',
      `Şehir: İstanbul\nSüre: ${selectedDuration}\nİlgi alanları: ${selectedInterests.join(', ')}\n\nRota oluşturma özelliğini sonraki aşamada ekleyeceğiz.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>

        <Text style={styles.smallTitle}>PUSULENS</Text>
        <Text style={styles.title}>Rotanı birlikte oluşturalım.</Text>

        <Text style={styles.subtitle}>
          Birkaç tercih yap, sana özel bir gezi planı hazırlayalım.
        </Text>

        <Text style={styles.sectionTitle}>Nereye gitmek istiyorsun?</Text>
        <View style={styles.cityCard}>
          <Text style={styles.cityText}>📍 İstanbul</Text>
          <Text style={styles.cityHint}>İlk sürüm için seçili şehir</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#D6DFD7',
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
  },
  selectedChip: {
    backgroundColor: GREEN,
    borderColor: GREEN,
  },
  chipText: {
    color: '#3D5545',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedChipText: {
    color: '#FFFFFF',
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
});