import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';

const COLORS = {
  forest: '#183E2D',
  green: '#315F46',
  cream: '#F8F7F1',
  white: '#FFFFFF',
  muted: '#718477',
  border: '#E0E8DE',
};

const MENU_ITEMS = [
  { icon: '◇', title: 'Rotalarım', subtitle: 'Gezi planlarımı görüntüle' },
  { icon: '♡', title: 'Favorilerim', subtitle: 'Kaydettiğim yerleri keşfet' },
  { icon: '⚙', title: 'Hesap Ayarları', subtitle: 'Hesap bilgilerimi düzenle' },
];

export default function ProfileScreen({ onBack, onFavorites }) {
  const showComingSoon = (feature) => {
    Alert.alert(
      'Yakında hazır!',
      `${feature} özelliği sonraki aşamada eklenecek.`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
            >
              <Text style={styles.backText}>← Geri</Text>
            </TouchableOpacity>

            <Text style={styles.brand}>✦ PUSULENS</Text>
          </View>

          <Text style={styles.headerLabel}>BENİM ALANIM</Text>

          <Text style={styles.headerTitle}>
            Yolculuğun,{'\n'}senin hikâyen.
          </Text>

          <Text style={styles.headerSubtitle}>
            Keşiflerini ve sana özel gezi planlarını burada yönet.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>P</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Pusulens Gezgini</Text>
            <Text style={styles.profileEmail}>
              Hesap bilgileri yüklenmedi
            </Text>
            <Text style={styles.demoLabel}>ÖRNEK PROFİL</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>KEŞİF ALANIM</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>—</Text>
            <Text style={styles.statLabel}>Rotalarım</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statBox}>
            <Text style={styles.statValue}>—</Text>
            <Text style={styles.statLabel}>Favorilerim</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statBox}>
            <Text style={styles.statValue}>—</Text>
            <Text style={styles.statLabel}>Keşiflerim</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>HESABIM</Text>

        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.menuItem,
                index !== MENU_ITEMS.length - 1 && styles.menuBorder,
              ]}
              onPress={() => {
                if (item.title === 'Favorilerim') {
                onFavorites();
                } else {
                showComingSoon(item.title);
                }
            }}
            >
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>{item.icon}</Text>
              </View>

              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>

              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert(
              'Çıkış Yap',
              'Oturum yönetimi backend bağlantısı tamamlandığında aktif olacak.'
            )
          }
        >
          <Text style={styles.logoutText}>Çıkış Yap</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>PUSULENS · HER YOLCULUK BİR HİKÂYE</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  scrollContent: {
    paddingBottom: 55,
  },
  header: {
    backgroundColor: COLORS.forest,
    paddingTop: 65,
    paddingHorizontal: 25,
    paddingBottom: 78,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 35,
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  brand: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerLabel: {
    color: '#B7D0BC',
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
    marginBottom: 12,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#C8DBCE',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 22,
    marginTop: -45,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#E5F0E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: COLORS.green,
    fontSize: 28,
    fontWeight: '700',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: COLORS.forest,
    fontSize: 17,
    fontWeight: '700',
  },
  profileEmail: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  demoLabel: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginTop: 8,
  },
  sectionLabel: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 32,
    marginBottom: 14,
    marginHorizontal: 25,
  },
  statsContainer: {
    marginHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingVertical: 22,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.forest,
    fontSize: 26,
    fontWeight: '700',
  },
  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: COLORS.border,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginHorizontal: 22,
    paddingHorizontal: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#EDF3EC',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  menuIconText: {
    fontSize: 22,
    color: COLORS.green,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: COLORS.forest,
    fontSize: 15,
    fontWeight: '600',
  },
  menuSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },
  menuArrow: {
    color: COLORS.muted,
    fontSize: 25,
  },
  logoutButton: {
    marginTop: 30,
    marginHorizontal: 22,
    paddingVertical: 17,
    borderWidth: 1,
    borderColor: '#D4B7B1',
    borderRadius: 15,
    alignItems: 'center',
  },
  logoutText: {
    color: '#A24F45',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    marginTop: 30,
    color: '#9BAB9D',
    fontSize: 10,
    letterSpacing: 1.5,
  },
});