import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';

// 🌐 আপনার লাইভ রেন্ডার ব্যাকএন্ড URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://suchona.onrender.com';

export default function LoginScreen() {
  const router = useRouter();
  
  // 📝 ইনপুট ও লোডিং স্টেটসমূহ
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(''); // কাস্টম মেসেজ দেখানোর জন্য স্টেট

  // 🔔 সর্বজনীন এলার্ট হ্যান্ডলার (Web & Mobile Compatible)
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      alert(`${title ? title + ': ' : ''}${message}`);
    } else {
      Alert.alert(title || 'Alert', message);
    }
  };

  // 🔑 লগইন হ্যান্ডলার ফাংশন
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      showAlert('ভুল ইনপুট', 'দয়া করে ইমেইল এবং পাসওয়ার্ড দুটিই পূরণ করুন।');
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailOrMobile: email.trim(),
          password: password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // 🟢 পপ-আপ ছাড়া বাটনের উপরে মেসেজ দেখানো
        setMessage('লগইন সফল হয়েছে!'); 

        // ⏱️ ১.৫ সেকেন্ড পর কোনো ক্লিক ছাড়াই প্রফাইলে নিয়ে যাবে
        setTimeout(() => {
          setMessage('');
          router.replace('/profile'); 
        }, 1500);

      } else {
        showAlert('লগইন ব্যর্থ', data.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <View style={styles.mainWrapper}>
      {/* হেডার অংশ */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.langSelector}>
          <Text style={styles.langText}>Lang</Text>
        </TouchableOpacity>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>Su</Text>
        </View>
      </View>

      {/* মূল কন্টেইনার */}
      <View style={styles.container}>
        
        {/* বাম দিক: ফর্মের অংশ */}
        <View style={styles.RightContainer}>
          <View style={styles.Fri}>
            <Text style={styles.title}>Suchona</Text>
          </View>
          <Text style={styles.subtitle}>Log in to your account</Text>
                
          <TextInput 
            style={styles.input} 
            placeholder="Email or phone number" 
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            placeholderTextColor="#8d949e"
            editable={!isLoading}
          />
          <TextInput 
            style={styles.input} 
            placeholder="Password" 
            secureTextEntry 
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#8d949e"
            editable={!isLoading}
          />

          {/* 🟢 সফল মেসেজটি দেখানোর জন্য UI */}
          {message ? (
            <Text style={styles.successMessageText}>{message}</Text>
          ) : null}
          
          <TouchableOpacity 
            style={[styles.loginButton, isLoading && styles.disabledButton]} 
            onPress={handleLogin} 
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>{isLoading ? 'Logging in...' : 'Log In'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.forgotContainer} 
            onPress={() => router.push('/forgotpassword')}
            disabled={isLoading}
          >
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          <View style={styles.divider} />
          
          <TouchableOpacity 
            style={styles.signUpLinkButton} 
            onPress={() => router.push('/signup')}
            disabled={isLoading}
          >
            <Text style={styles.signUpLinkText}>Create new account</Text>
          </TouchableOpacity>
        </View>

        {/* ডান দিক: ছবি বা তথ্যের অংশ */}
        <View style={styles.LeftContainer}>
          <View style={styles.topRow}>
            <View style={[styles.pentagonBox, styles.Img]}>
              <Text style={styles.boxText}>Pictur-1</Text>
            </View>
            <View style={[styles.pentagonBox, styles.Img]}>
              <Text style={styles.boxText}>Pictur-2</Text>
            </View>
          </View>
          
          <View style={[styles.pentagonBox, styles.videoBg]}>
            <Text style={styles.boxText}>Video</Text>
          </View>
          
          <Text style={styles.rightText}>Connect with friends and the world around you.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { height: '100%', width: '100%', flex: 1, backgroundColor: '#fff', position: 'absolute' },
  header: { position: 'absolute', top: 5, right: 10, flexDirection: 'row', alignItems: 'center', gap: 15, zIndex: 10, height: '7%' },
  langSelector: { paddingHorizontal: 15, paddingVertical: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, backgroundColor: 'white' },
  langText: { fontSize: 16, color: '#1877f0', fontWeight: 'bold' },
  logoCircle: { width: 40, height: 40, margin: 5, borderRadius: 20, backgroundColor: '#1877f2', justifyContent: 'center', alignItems: 'center' },
  logoText: { color: '#fff', fontWeight: 'bold', fontSize: 20 },
  container: { flex: 1, flexDirection: 'row', height: '93%', width: '100%', paddingHorizontal: '1%', backgroundColor: '#f0f2f5', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 50 },
  RightContainer: { width: '44%', height: '93%', justifyContent: 'center', padding: 10, alignItems: 'flex-start', margin: '.50%', paddingTop: 40 },
  title: { fontSize: 40, color: '#1877f2', fontWeight: 'bold', marginBottom: 10, justifyContent: 'center', position: 'absolute', alignItems: 'flex-start', marginLeft: -35, marginTop: -20 },
  Fri: { justifyContent: 'center', alignContent: 'flex-start', alignSelf: 'center', marginBottom: 20 },
  subtitle: { fontSize: 12, marginBottom: 2, textAlign: 'left', alignSelf: 'flex-start', color: '#444' },
  input: { borderWidth: 1, padding: 15, marginBottom: 15, borderRadius: 8, borderColor: '#ccc', width: '100%', color: '#1c1e21' },
  successMessageText: { color: '#2e7d32', fontSize: 15, fontWeight: 'bold', textAlign: 'center', width: '100%', marginBottom: 10 },
  loginButton: { backgroundColor: '#1877f0', paddingVertical: 12, borderRadius: 35, width: '100%', marginTop: 5 },
  disabledButton: { backgroundColor: '#80b3f7' },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: 20 },
  forgotContainer: { alignSelf: 'center' },
  forgotPassword: { color: '#1877f2', textAlign: 'center', marginTop: 10, marginBottom: 5, alignSelf: 'center' },
  divider: { height: 1, backgroundColor: '#dddddd', marginVertical: 20, width: '100%' },
  signUpLinkButton: { backgroundColor: '#42b72a', paddingVertical: 15, paddingHorizontal: 25, borderRadius: 25, marginTop: 5, alignSelf: 'center' },
  signUpLinkText: { color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: 18 },
  LeftContainer: { width: '55%', justifyContent: 'center', alignItems: 'flex-start', height: '93%', margin: '.5%', paddingTop: 2 },
  pentagonBox: { height: '90%', width: '55%', justifyContent: 'center', alignItems: 'center', borderRadius: 55, marginVertical: 5, margin: '.5%', elevation: 2, backgroundColor: '#2e66b6' },
  topRow: { flexDirection: 'row', justifyContent: 'center', borderRadius: 25, gap: 10, width: '100%', height: '35%', margin: 5 },
  Img: { width: '35%', height: '100%' , borderColor: '#000', borderWidth: 5 },
  boxText: { color: '#000', fontWeight: 'bold', fontSize: 26 },
  videoBg: { width: '35%', height: '35%', borderColor: '#000', borderWidth: 5, margin: '5%', alignSelf: 'center' },
  rightText: { fontSize: 18, textAlign: 'center', padding: 10, color: '#000000' }
});