import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 

// 🌐 আপনার লাইভ রেন্ডার ব্যাকএন্ড URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://suchona.onrender.com';

export default function SignUpScreen() {
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isPasswordVisible, setIsPasswordVisible] = useState(false); 
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  
  const [dobDay, setDobDay] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [gender, setGender] = useState(''); 

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  
  // 🔔 অটো-ডিসমিসাল টোস্ট মেসেজ স্টেট
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  // ⏱️ ২ সেকেন্ড পপ-আপ দেখিয়ে অটো-নেভিগেট করার ফাংশন (No OK Button Needed)
  const showAutoToast = (message, callback, duration = 2000) => {
    setToast({ visible: true, message, type: 'success' });

    setTimeout(() => {
      setToast({ visible: false, message: '', type: 'success' });
      if (callback) callback(); // ২ সেকেন্ড পর রিডাইরেক্ট বা পরবর্তী ধাপে যাবে
    }, duration);
  };

  // 🔔 সর্বজনীন এলার্ট হ্যান্ডলার (ইনপুট ভুল থাকলে দেখানোর জন্য)
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      alert(`${title ? title + ': ' : ''}${message}`);
    } else {
      Alert.alert(title || 'Alert', message);
    }
  };

  const handleSignUp = async () => {
    if (!firstName.trim()) {
      showAlert('ভুল ইনপুট', 'দয়া করে আপনার First name লিখুন। এটি বাদ দেওয়া যাবে না।');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      showAlert('ভুল ইনপুট', 'দয়া করে একটি সঠিক ইমেইল আইডি লিখুন।');
      return;
    }

    if (password.length < 8) {
      showAlert('দুর্বল পাসওয়ার্ড', 'পাসওয়ার্ডটি অবশ্যই সর্বনিম্ন ৮ অক্ষরের হতে হবে।');
      return;
    }

    const hasNumber = /\d/.test(password);
    if (!hasNumber) {
      showAlert('দুর্বল পাসওয়ার্ড', 'পাসওয়ার্ডে অবশ্যই সংখ্যা থাকতে হবে!');
      return;
    }

    if (password !== confirmPassword) {
      showAlert('পাসওয়ার্ড অমিল', 'পাসওয়ার্ড মিল নেই! দুটি ঘরেই একই পাসওয়ার্ড লিখুন।');
      return;
    }

    if (!dobDay || !dobMonth || !dobYear) {
      showAlert('ভুল ইনপুট', 'দয়া করে আপনার জন্ম তারিখ, মাস ও বছর সম্পূর্ণ পূরণ করুন।');
      return;
    }

    if (!gender) {
      showAlert('ভুল ইনপুট', 'দয়া করে আপনার লিঙ্গ (Gender) নির্বাচন করুন।');
      return;
    }

    try {
      setIsLoading(true);

      // 🎯 ওটিপি কোড পাঠানোর রিকুয়েস্ট
      const response = await fetch(`${API_BASE_URL}/api/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrMobile: email.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        // 🟢 ২ সেকেন্ড নোটিফিকেশন দেখিয়ে অটো-নেভিগেট হবে
        showAutoToast('ওটিপি কোডটি আপনার ইমেইলে পাঠানো হয়েছে!', () => {
          router.push({
            pathname: '/verify-otp',
            params: { 
              firstName: firstName.trim(), 
              surname: surname.trim(), 
              emailOrMobile: email.trim(), 
              password,
              dob: `${dobDay}-${dobMonth}-${dobYear}`, 
              gender 
            }
          });
        });
      } else {
        showAlert('এরর', data.message || 'ওটিপি পাঠাতে ব্যর্থ হয়েছে।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* 🟢 ভাসমান অটো-ক্লোজিং টোস্ট মেসেজ UI */}
      {toast.visible && (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}

      <View style={styles.formWrapper}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>It's quick and easy.</Text>
        
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* নাম (First Name & Surname) */}
          <View style={styles.row}>
            <TextInput 
              style={[styles.input, styles.halfInput]} 
              placeholder="First name" 
              value={firstName}
              onChangeText={setFirstName} 
              placeholderTextColor="#8d949e" 
            />
            <TextInput 
              style={[styles.input, styles.halfInput]} 
              placeholder="Surname (Optional)" 
              value={surname}
              onChangeText={setSurname} 
              placeholderTextColor="#8d949e" 
            />
          </View>
          
          {/* ইমেইল এড্রেস */}
          <TextInput 
            style={styles.input} 
            placeholder="Email address" 
            value={email}
            onChangeText={setEmail} 
            placeholderTextColor="#8d949e"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          {/* 🔑 নতুন পাসওয়ার্ড ঘর */}
          <View style={styles.passwordWrapper}>
            <TextInput 
              style={styles.passwordInput} 
              placeholder="New password" 
              value={password}
              onChangeText={setPassword} 
              placeholderTextColor="#8d949e" 
              secureTextEntry={!isPasswordVisible} 
            />
            <TouchableOpacity style={styles.eyeIcon} onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Ionicons name={isPasswordVisible ? "eye" : "eye-off"} size={20} color="#606770" />
            </TouchableOpacity>
          </View>

          {/* 🔑 কনফার্ম পাসওয়ার্ড ঘর */}
          <View style={styles.passwordWrapper}>
            <TextInput 
              style={styles.passwordInput} 
              placeholder="Confirm password" 
              value={confirmPassword}
              onChangeText={setConfirmPassword} 
              placeholderTextColor="#8d949e" 
              secureTextEntry={!isConfirmPasswordVisible} 
            />
            <TouchableOpacity style={styles.eyeIcon} onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}>
              <Ionicons name={isConfirmPasswordVisible ? "eye" : "eye-off"} size={20} color="#606770" />
            </TouchableOpacity>
          </View>

          {/* 📅 জন্ম তারিখ */}
          <Text style={styles.sectionLabel}>Date of birth</Text>
          <View style={styles.row}>
            <TextInput 
              style={[styles.input, styles.tripleInput]} 
              placeholder="Day" 
              value={dobDay}
              keyboardType="numeric" 
              maxLength={2} 
              onChangeText={setDobDay} 
              placeholderTextColor="#8d949e" 
            />
            <TextInput 
              style={[styles.input, styles.tripleInput]} 
              placeholder="Month" 
              value={dobMonth}
              maxLength={15} 
              onChangeText={setDobMonth} 
              placeholderTextColor="#8d949e" 
            />
            <TextInput 
              style={[styles.input, styles.tripleInput]} 
              placeholder="Year" 
              value={dobYear}
              keyboardType="numeric" 
              maxLength={4} 
              onChangeText={setDobYear} 
              placeholderTextColor="#8d949e" 
            />
          </View>

          {/* 🚻 লিঙ্গ */}
          <Text style={styles.sectionLabel}>Gender</Text>
          <View style={styles.row}>
            <TouchableOpacity 
              style={[styles.genderBox, gender === 'Male' && styles.genderBoxSelected]} 
              onPress={() => setGender('Male')}
            >
              <Text style={styles.genderText}>Male</Text>
              <View style={[styles.radioCircle, gender === 'Male' && styles.radioCircleSelected]} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.genderBox, gender === 'Female' && styles.genderBoxSelected]} 
              onPress={() => setGender('Female')}
            >
              <Text style={styles.genderText}>Female</Text>
              <View style={[styles.radioCircle, gender === 'Female' && styles.radioCircleSelected]} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.policyText}>By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy.</Text>
          
          {/* সাইন আপ বাটন */}
          <TouchableOpacity 
            style={[styles.signUpButton, isLoading && styles.disabledButton]} 
            onPress={handleSignUp}
            disabled={isLoading}
          >
            <Text style={styles.signUpButtonText}>
              {isLoading ? 'Sending OTP...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => router.replace('/')} style={styles.loginLink} disabled={isLoading}>
            <Text style={styles.loginLinkText}>Already have an account?</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', justifyContent: 'center', alignItems: 'center' },
  formWrapper: { width: '100%', maxWidth: 432, backgroundColor: '#fff', borderRadius: 10, padding: 16, elevation: 3 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1c1e21' },
  subtitle: { fontSize: 15, color: '#606770', marginTop: 4, marginBottom: 10 },
  scrollContent: { width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  input: { width: '100%', height: 40, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 5, paddingHorizontal: 11, marginBottom: 12, color: '#1c1e21' },
  halfInput: { width: '48%' },
  tripleInput: { width: '31%', marginBottom: 0, textAlign: 'center' },
  passwordWrapper: { flexDirection: 'row', alignItems: 'center', width: '100%', height: 40, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 5, marginBottom: 12 },
  passwordInput: { flex: 1, height: '100%', paddingHorizontal: 11, color: '#1c1e21' },
  eyeIcon: { paddingHorizontal: 12, justifyContent: 'center', alignItems: 'center', height: '100%' },
  sectionLabel: { fontSize: 14, color: '#606770', marginBottom: 6, fontWeight: '600' },
  genderBox: { flex: 1, flexDirection: 'row', height: 40, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 5, justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, marginHorizontal: 4 },
  genderBoxSelected: { borderColor: '#1877f2', backgroundColor: '#e7f3ff' },
  genderText: { color: '#1c1e21', fontSize: 15 },
  radioCircle: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#ccd0d5', backgroundColor: '#fff' },
  radioCircleSelected: { borderColor: '#1877f2', backgroundColor: '#1877f2' },
  policyText: { fontSize: 11, color: '#777', marginVertical: 10 },
  signUpButton: { backgroundColor: '#00a400', width: '70%', alignSelf: 'center', paddingVertical: 10, borderRadius: 6, alignItems: 'center', marginTop: 10 },
  disabledButton: { backgroundColor: '#80d280' },
  signUpButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  loginLink: { marginTop: 15, alignSelf: 'center' },
  loginLinkText: { color: '#1877f2', fontSize: 15 },

  // 🟢 কাস্টম ভাসমান পপ-আপের স্টাইল
  toastContainer: {
    position: 'absolute',
    top: 40,
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    zIndex: 9999,
    elevation: 5,
    maxWidth: '90%',
    alignSelf: 'center'
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600'
  }
});