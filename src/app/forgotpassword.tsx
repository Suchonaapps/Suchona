import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// 🌐 আপনার লাইভ রেন্ডার ব্যাকএন্ড URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://suchona.onrender.com';

export default function ForgotPasswordScreen() {
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  // 🔄 স্টেপ কন্ট্রোল (Step 1 = ইমেইল দেওয়া, Step 2 = ওটিপি ও নতুন পাসওয়ার্ড)
  const [step, setStep] = useState(1);
  
  // 📝 ইনপুট স্টেটসমূহ
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // 👁️ শো/হাইড স্টেট
  const [secureNewPassword, setSecureNewPassword] = useState(true);
  const [secureConfirmPassword, setSecureConfirmPassword] = useState(true);

  // ⏳ ৫ মিনিটের টাইমার স্টেট
  const [timeLeft, setTimeLeft] = useState(300);
  const [isLoading, setIsLoading] = useState(false);

  // 🔔 সর্বজনীন এলার্ট হ্যান্ডলার (Web & Mobile Compatible)
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      alert(`${title ? title + ': ' : ''}${message}`);
    } else {
      Alert.alert(title || 'Alert', message);
    }
  };

  // 🟢 Client-side mounting ফিক্স
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 🕒 কাউন্টডাউন টাইমার লজিক
  useEffect(() => {
    if (step !== 2 || timeLeft === 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft, step]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  // 📨 ধাপ ১: ওটিপি কোড পাঠানোর ফাংশন
  const handleSendResetCode = async () => {
    if (!email.trim()) {
      showAlert('ভুল ইনপুট', 'দয়া করে আপনার ইমেইল আইডিটি লিখুন।');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      showAlert('ভুল ইনপুট', 'দয়া করে একটি সঠিক ইমেইল আইডি লিখুন।');
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('সফল হয়েছে', 'পাসওয়ার্ড রিসেট কোডটি আপনার ইমেইলে পাঠানো হয়েছে।');
        setStep(2);
        setTimeLeft(300);
      } else {
        showAlert('এরর', data.message || 'অ্যাকাউন্টটি খুঁজে পাওয়া যায়নি।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };

  // 🔐 ধাপ ২: পাসওয়ার্ড রিসেট কনফার্ম করার ফাংশন
  const handleResetPassword = async () => {
    if (timeLeft === 0) {
      showAlert('সময় শেষ', 'ওটিপি কোডের মেয়াদ শেষ! আবার কোড রিকোয়েস্ট করুন।');
      return;
    }
    if (!otp || otp.length < 6) {
      showAlert('ভুল কোড', 'দয়া করে ৬ ডিজিটের ওটিপি কোডটি লিখুন।');
      return;
    }
    if (newPassword.length < 8) {
      showAlert('দুর্বল পাসওয়ার্ড', 'পাসওয়ার্ডটি অবশ্যই সর্বনিম্ন ৮ অক্ষরের হতে হবে।');
      return;
    }
    if (!/\d/.test(newPassword)) {
      showAlert('দুর্বল পাসওয়ার্ড', 'পাসওয়ার্ডে অবশ্যই সংখ্যা থাকতে হবে!');
      return;
    }
    if (newPassword !== confirmPassword) {
      showAlert('পাসওয়ার্ড অমিল', 'দুটি পাসওয়ার্ড একে অপরের সাথে মিলছে না!');
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`https://suchona.onrender.com/api/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.trim(),
          newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('সফল হয়েছে', 'আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে। নতুন পাসওয়ার্ড দিয়ে লগইন করুন।');
        router.replace('/');
      } else {
        showAlert('এরর', data.message || 'ভেরিফিকেশন ব্যর্থ হয়েছে।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.formWrapper}>
        
        {/* ----------------- STEP 1: ইমেইল খোঁজার স্ক্রিন ----------------- */}
        {step === 1 && (
          <View>
            <Text style={styles.title}>Find Your Account</Text>
            <Text style={styles.subtitle}>
              আপনার অ্যাকাউন্টের ইমেইল অ্যাড্রেসটি লিখুন। আমরা ওই ইমেইলে একটি পাসওয়ার্ড রিসেট ওটিপি কোড পাঠাবো।
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#8d949e"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TouchableOpacity 
              style={[styles.primaryButton, isLoading && styles.disabledButton]} 
              onPress={handleSendResetCode} 
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>{isLoading ? 'Searching...' : 'Search Account'}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ----------------- STEP 2: ওটিপি ও নতুন পাসওয়ার্ড দেওয়ার স্ক্রিন ----------------- */}
        {step === 2 && (
          <View>
            <Text style={styles.title}>Reset Your Password</Text>
            <Text style={styles.subtitle}>
              {email} ইমেইলে পাঠানো ৬ ডিজিটের কোডটি এবং আপনার নতুন পাসওয়ার্ডটি নিচে সেট করুন।
            </Text>

            <TextInput
              style={[styles.input, { textAlign: 'center', letterSpacing: 5, fontSize: 20 }]}
              placeholder="000000"
              value={otp}
              onChangeText={setOtp}
              placeholderTextColor="#8d949e"
              keyboardType="numeric"
              maxLength={6}
              editable={timeLeft > 0 && !isLoading}
            />

            {/* 👁️ নতুন পাসওয়ার্ড ইনপুট বক্স */}
            <View style={styles.passwordInputContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="New Password"
                value={newPassword}
                onChangeText={setNewPassword}
                placeholderTextColor="#8d949e"
                secureTextEntry={secureNewPassword}
                editable={timeLeft > 0 && !isLoading}
              />
              <TouchableOpacity 
                style={styles.eyeButton} 
                onPress={() => setSecureNewPassword(!secureNewPassword)}
              >
                <Ionicons 
                  name={secureNewPassword ? 'eye-off-outline' : 'eye-outline'} 
                  size={22} 
                  color="#606770" 
                />
              </TouchableOpacity>
            </View>

            {/* 👁️ কনফার্ম পাসওয়ার্ড ইনপুট বক্স */}
            <View style={styles.passwordInputContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholderTextColor="#8d949e"
                secureTextEntry={secureConfirmPassword}
                editable={timeLeft > 0 && !isLoading}
              />
              <TouchableOpacity 
                style={styles.eyeButton} 
                onPress={() => setSecureConfirmPassword(!secureConfirmPassword)}
              >
                <Ionicons 
                  name={secureConfirmPassword ? 'eye-off-outline' : 'eye-outline'} 
                  size={22} 
                  color="#606770" 
                />
              </TouchableOpacity>
            </View>

            {/* 🕒 টাইমার */}
            <View style={styles.timerWrapper}>
              <Text style={[styles.timerText, timeLeft === 0 && styles.timerExpiredText]}>
                {timeLeft > 0 ? `Code expires in: ${formatTime(timeLeft)}` : 'Code has expired!'}
              </Text>
            </View>

            <TouchableOpacity 
              style={[styles.primaryButton, (timeLeft === 0 || isLoading) && styles.disabledButton]} 
              onPress={handleResetPassword}
              disabled={timeLeft === 0 || isLoading}
            >
              <Text style={styles.buttonText}>{isLoading ? 'Updating...' : 'Reset Password'}</Text>
            </TouchableOpacity>

            {/* 🔄 রিসেন্ড বাটন */}
            {timeLeft === 0 && (
              <TouchableOpacity style={styles.resendButton} onPress={handleSendResetCode} disabled={isLoading}>
                <Text style={styles.resendButtonText}>{isLoading ? 'Sending...' : 'Resend OTP Code'}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* 🔙 ব্যাক টু লগইন বাটন */}
        <TouchableOpacity 
          style={styles.cancelLink} 
          onPress={() => (step === 2 ? setStep(1) : router.back())}
          disabled={isLoading}
        >
          <Text style={styles.cancelLinkText}>
            {step === 2 ? 'Go Back' : 'Cancel & Log In'}
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', justifyContent: 'center', alignItems: 'center', padding: 16 },
  formWrapper: { width: '100%', maxWidth: 432, backgroundColor: '#fff', borderRadius: 10, padding: 24, elevation: 3 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1c1e21', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#606770', marginTop: 8, marginBottom: 20, textAlign: 'center', lineHeight: 20 },
  input: { width: '100%', height: 48, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 6, paddingHorizontal: 12, marginBottom: 15, fontSize: 16, color: '#1c1e21' },
  
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 48,
    backgroundColor: '#f5f6f7',
    borderWidth: 1,
    borderColor: '#ccd0d5',
    borderRadius: 6,
    marginBottom: 15,
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#1c1e21',
  },
  eyeButton: {
    padding: 4,
  },

  primaryButton: { backgroundColor: '#1877f2', width: '100%', paddingVertical: 12, borderRadius: 6, alignItems: 'center', marginTop: 5 },
  disabledButton: { backgroundColor: '#ccd0d5' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  
  timerWrapper: { marginBottom: 15, alignItems: 'center' },
  timerText: { fontSize: 14, color: '#1877f2', fontWeight: '600' },
  timerExpiredText: { color: '#ce1212' },

  resendButton: { marginTop: 15, alignSelf: 'center' },
  resendButtonText: { color: '#1877f2', fontSize: 14, fontWeight: 'bold' },

  cancelLink: { marginTop: 20, alignSelf: 'center' },
  cancelLinkText: { color: '#606770', fontSize: 14, fontWeight: '500' }
});