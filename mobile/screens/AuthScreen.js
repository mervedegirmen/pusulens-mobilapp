import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/api';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    StyleSheet,
    Alert,
} from 'react-native';

const COLORS = {
    forest: '#183E2D',
    green: '#315F46',
    cream: '#F8F7F1',
    white: '#FFFFFF',
    muted: '#718477',
    border: '#DCE5DC',
};

export default function AuthScreen({ onLoginSuccess }) {
    const [mode, setMode] = useState('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const isRegister = mode === 'register';

    const changeMode = (newMode) => {
        setMode(newMode);
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setShowPassword(false);
    };

    const handleSubmit = async () => {
        if (isRegister && !name.trim()) {
            Alert.alert('Eksik bilgi', 'Lütfen adını gir.');
            return;
        }

        if (!email.trim() || !password) {
            Alert.alert(
                'Eksik bilgi',
                'Lütfen e-posta adresini ve şifreni gir.'
            );
            return;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

        if (!emailValid) {
            Alert.alert('Geçersiz e-posta', 'Geçerli bir e-posta adresi gir.');
            return;
        }

        if (isRegister && password.length < 8) {
            Alert.alert(
                'Şifre çok kısa',
                'Şifren en az 8 karakter olmalı.'
            );
            return;
        }

        if (isRegister && password !== confirmPassword) {
            Alert.alert('Şifreler eşleşmiyor', 'Şifrelerini kontrol et.');
            return;
        }

        try {
    if (isRegister) {
        await registerUser(name.trim(), email.trim(), password);
        Alert.alert('Başarılı', 'Kaydın oluşturuldu! Şimdi giriş yapabilirsin.');
        changeMode('login');
    } else {
        const user = await loginUser(email.trim(), password);
        Alert.alert('Hoş geldin!', `${user.name}, giriş başarılı!`);
        onLoginSuccess?.(user);
    }
} catch (error) {
    Alert.alert('İşlem başarısız', error.message);
}
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
        >
            <StatusBar barStyle="light-content" />

            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.hero}>
                    <View style={styles.decorativeCircle} />

                    <Text style={styles.logo}>✦ PUSULENS</Text>

                    <View style={styles.heroContent}>
                        <Text style={styles.heroSymbol}>⌁</Text>

                        <Text style={styles.heroTitle}>
                            Her yolculuk{'\n'}bir keşifle başlar.
                        </Text>

                        <Text style={styles.heroSubtitle}>
                            Yeni yerler, yeni hikâyeler ve sana özel rotalar.
                        </Text>
                    </View>

                    <Text style={styles.heroFooter}>KEŞFET • DENEYİMLE • HATIRLA</Text>
                </View>

                <View style={styles.formContainer}>
                    <Text style={styles.welcomeTitle}>
                        {isRegister ? 'Aramıza katıl.' : 'Tekrar hoş geldin.'}
                    </Text>

                    <Text style={styles.welcomeSubtitle}>
                        {isRegister
                            ? 'Yeni maceralara başlamak için hesabını oluştur.'
                            : 'Kaldığın yerden keşfetmeye devam et.'}
                    </Text>

                    <View style={styles.tabs}>
                        <TouchableOpacity
                            style={[styles.tab, !isRegister && styles.activeTab]}
                            onPress={() => changeMode('login')}
                        >
                            <Text
                                style={[styles.tabText, !isRegister && styles.activeTabText]}
                            >
                                Giriş Yap
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.tab, isRegister && styles.activeTab]}
                            onPress={() => changeMode('register')}
                        >
                            <Text
                                style={[styles.tabText, isRegister && styles.activeTabText]}
                            >
                                Kayıt Ol
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {isRegister && (
                        <View style={styles.field}>
                            <Text style={styles.label}>Adın</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Adını gir"
                                placeholderTextColor="#9BA9A0"
                                value={name}
                                onChangeText={setName}
                                autoCapitalize="words"
                                autoComplete="name"
                            />
                        </View>
                    )}

                    <View style={styles.field}>
                        <Text style={styles.label}>E-posta adresi</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="ornek@email.com"
                            placeholderTextColor="#9BA9A0"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            autoComplete="email"
                        />
                    </View>

                    <View style={styles.field}>
                        <Text style={styles.label}>Şifre</Text>

                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="Şifreni gir"
                                placeholderTextColor="#9BA9A0"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                autoComplete={isRegister ? 'off' : 'current-password'}
                            />

                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.showButton}
                            >
                                <Text style={styles.showText}>
                                    {showPassword ? 'Gizle' : 'Göster'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {isRegister && (
                        <View style={styles.field}>
                            <Text style={styles.label}>Şifre tekrar</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Şifreni tekrar gir"
                                placeholderTextColor="#9BA9A0"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                autoComplete="off"
                            />
                        </View>
                    )}
                    {!isRegister && (
                        <TouchableOpacity
                            style={styles.forgotPasswordButton}
                            onPress={() =>
                                Alert.alert(
                                    'Şifremi Unuttum',
                                    'Şifre sıfırlama özelliği backend bağlantısı tamamlandığında kullanılabilecek.'
                                )
                            }
                        >
                            <Text style={styles.forgotPasswordText}>
                                Şifremi Unuttum?
                            </Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={handleSubmit}
                    >
                        <Text style={styles.submitText}>
                            {isRegister ? 'Hesap Oluştur →' : 'Giriş Yap →'}
                        </Text>
                    </TouchableOpacity>

                    <Text style={styles.bottomText}>
                        {isRegister
                            ? 'Zaten hesabın var mı?'
                            : 'Henüz bir hesabın yok mu?'}
                    </Text>

                    <TouchableOpacity
                        style={styles.switchButton}
                        onPress={() => changeMode(isRegister ? 'login' : 'register')}
                    >
                        <Text style={styles.switchText}>
                            {isRegister ? 'Giriş Yap' : 'Hemen Kayıt Ol'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
    },
    scrollContent: {
        flexGrow: 1,
    },
    hero: {
        backgroundColor: COLORS.forest,
        minHeight: 310,
        paddingTop: 65,
        paddingHorizontal: 28,
        paddingBottom: 25,
        overflow: 'hidden',
        justifyContent: 'space-between',
    },
    decorativeCircle: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#29543D',
        right: -105,
        top: 25,
    },
    logo: {
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 3,
        color: COLORS.white,
    },
    heroContent: {
        marginTop: 25,
    },
    heroSymbol: {
        color: '#B3C6AE',
        fontSize: 35,
        marginBottom: 4,
    },
    heroTitle: {
        color: COLORS.white,
        fontSize: 31,
        lineHeight: 39,
        fontWeight: '700',
    },
    heroSubtitle: {
        color: '#CDDCD0',
        fontSize: 13,
        lineHeight: 20,
        marginTop: 10,
        maxWidth: 280,
    },
    heroFooter: {
        color: '#A9C4AE',
        fontSize: 9,
        letterSpacing: 2,
        marginTop: 16,
    },
    formContainer: {
        flex: 1,
        paddingHorizontal: 26,
        paddingTop: 27,
        paddingBottom: 45,
    },
    welcomeTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: COLORS.forest,
    },
    welcomeSubtitle: {
        fontSize: 13,
        color: COLORS.muted,
        marginTop: 6,
        marginBottom: 22,
        lineHeight: 19,
    },
    tabs: {
        flexDirection: 'row',
        backgroundColor: '#E9EEE7',
        borderRadius: 15,
        padding: 4,
        marginBottom: 21,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 12,
    },
    activeTab: {
        backgroundColor: COLORS.white,
    },
    tabText: {
        color: COLORS.muted,
        fontSize: 14,
        fontWeight: '600',
    },
    activeTabText: {
        color: COLORS.forest,
        fontWeight: '700',
    },
    field: {
        marginBottom: 15,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.forest,
        marginBottom: 8,
    },
    input: {
        height: 52,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 13,
        backgroundColor: COLORS.white,
        paddingHorizontal: 15,
        fontSize: 14,
        color: COLORS.forest,
    },
    passwordContainer: {
        height: 52,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 13,
        backgroundColor: COLORS.white,
    },
    passwordInput: {
        flex: 1,
        height: '100%',
        paddingHorizontal: 15,
        fontSize: 14,
        color: COLORS.forest,
    },
    showButton: {
        paddingHorizontal: 13,
        paddingVertical: 12,
    },
    showText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.green,
    },
    submitButton: {
        marginTop: 10,
        backgroundColor: COLORS.green,
        borderRadius: 15,
        paddingVertical: 17,
        alignItems: 'center',
    },
    submitText: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.white,
    },
    bottomText: {
        textAlign: 'center',
        color: COLORS.muted,
        marginTop: 23,
        fontSize: 13,
    },
    switchButton: {
        alignSelf: 'center',
        padding: 10,
    },
    switchText: {
        color: COLORS.green,
        fontSize: 14,
        fontWeight: '700',
    },
    forgotPasswordButton: {
        alignSelf: 'flex-end',
        marginTop: 2,
        marginBottom: 12,
        paddingVertical: 8,
    },
    forgotPasswordText: {
        color: '#315F46',
        fontSize: 13,
        fontWeight: '600',
    },
});