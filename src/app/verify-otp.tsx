import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

// 🌐 আপনার লাইভ ব্যাকএন্ড URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://suchona.onrender.com';

export default function VerifyOtpScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { firstName, surname, emailOrMobile, password } = params;

  const [otp, setOtp] = useState('');
  
  // ⏳ ৫ মিনিট = ৩০০ সেকেন্ডের টাইমার স্টেট
  const [timeLeft, setTimeLeft] = useState(300); 
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // 🔔 সর্বজনীন এলার্ট হ্যান্ডলার (Web & Mobile Compatible)
  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      alert(`${title ? title + ': ' : ''}${message}`);
    } else {
      Alert.alert(title || 'Alert', message);
    }
  };

  // 🕒 কাউন্টডাউন টাইমার লজিক
  useEffect(() => {
    if (timeLeft === 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  // ⏱️ সময় ফরম্যাট করার ফাংশন (যেমন: 04:59)
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  // 🚀 ওটিপি ভেরিফাই ও অ্যাকাউন্ট তৈরি করার ফাংশন
  const handleVerifyOtp = async () => {
    if (timeLeft === 0) {
      showAlert('সময় শেষ', "ওটিপি কোডের ৫ মিনিটের মেয়াদ শেষ হয়ে গেছে! অনুগ্রহ করে 'Resend OTP' বাটনে ক্লিক করুন।");
      return;
    }

    if (!otp || otp.length < 6) {
      showAlert('ভুল কোড', "দয়া করে ৬ ডিজিটের সঠিক ওটিপি কোডটি লিখুন।");
      return;
    }

    try {
      setIsLoading(true);

      // 🎯 ফিক্সড: /api/send-otp এর বদলে /api/signup রুটে হিট করবে
      const response = await fetch(`https://suchona.onrender.com/api/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          firstName, 
          surname, 
          emailOrMobile, 
          password, 
          otp: otp.trim() 
        })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('সফল হয়েছে', 'অভিনন্দন! আপনার অ্যাকাউন্টটি সফলভাবে তৈরি হয়েছে।');
        router.replace('/'); 
      } else {
        showAlert('ভেরিফিকেশন ব্যর্থ', data.message || 'ভেরিফিকেশন করতে সমস্যা হয়েছে।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsLoading(false);
    }
  };

  // 🔄 ওটিপি পুনরায় পাঠানোর ফাংশন (Resend OTP)
  const handleResendOtp = async () => {
    try {
      setIsResending(true);

      // 🎯 ফিক্সড: ব্যাকএন্ড 'emailOrMobile' কী (key) এক্সপেক্ট করে
      const response = await fetch(`${API_BASE_URL}/api/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrMobile })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('সফল হয়েছে', 'নতুন ওটিপি কোডটি আপনার ইমেইলে পাঠানো হয়েছে!');
        setTimeLeft(300); // 🔄 টাইমার আবার ৫ মিনিটে রিসেট হবে
        setOtp('');
      } else {
        showAlert('এরর', data.message || 'ওটিপি পাঠাতে ব্যর্থ হয়েছে।');
      }
    } catch (error) {
      console.error(error);
      showAlert('নেটওয়ার্ক এরর', 'সার্ভারে যোগাযোগ করা যাচ্ছে না।');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formWrapper}>
        <Text style={styles.title}>Enter Security Code</Text>
        <Text style={styles.subtitle}>
          আপনার {emailOrMobile} ঠিকানায় একটি ৬ ডিজিটের কোড পাঠানো হয়েছে। অ্যাকাউন্ট কনফার্ম করতে কোডটি নিচে বসান।
        </Text>

        <TextInput
          style={styles.input}
          placeholder="000000"
          value={otp}
          onChangeText={setOtp}
          placeholderTextColor="#8d949e"
          keyboardType="numeric"
          maxLength={6}
          editable={timeLeft > 0 && !isLoading}
        />

        {/* 🕒 ডিজিটাল ওয়াচ / টাইমার ডিসপ্লে */}
        <View style={styles.timerWrapper}>
          <Text style={[styles.timerText, timeLeft === 0 && styles.timerExpiredText]}>
            {timeLeft > 0 ? `Code expires in: ${formatTime(timeLeft)}` : 'Code has expired!'}
          </Text>
        </View>

        {/* 🔑 ওটিপি কনফার্ম বাটন */}
        <TouchableOpacity 
          style={[styles.confirmButton, (timeLeft === 0 || isLoading) && styles.disabledButton]} 
          onPress={handleVerifyOtp}
          disabled={timeLeft === 0 || isLoading}
        >
          <Text style={styles.confirmButtonText}>
            {isLoading ? 'Verifying...' : 'Confirm'}
          </Text>
        </TouchableOpacity>
        
        {/* 🔄 ওটিপি পুনরায় পাঠানোর অপশন */}
        <View style={styles.resendWrapper}>
          <Text style={styles.resendLabel}>Didn't get the code? </Text>
          <TouchableOpacity 
            onPress={handleResendOtp} 
            disabled={timeLeft > 0 || isResending || isLoading}
          >
            <Text style={[styles.resendLinkText, (timeLeft > 0 || isResending || isLoading) && styles.disabledResendLink]}>
              {isResending ? 'Sending...' : 'Resend OTP'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.cancelLink} 
          onPress={() => router.back()}
          disabled={isLoading}
        >
          <Text style={styles.cancelLinkText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', justifyContent: 'center', alignItems: 'center', padding: 16 },
  formWrapper: { width: '100%', maxWidth: 432, backgroundColor: '#fff', borderRadius: 10, padding: 20, elevation: 3 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1c1e21', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#606770', marginTop: 8, marginBottom: 20, textAlign: 'center', lineHeight: 20 },
  input: { width: '100%', height: 48, backgroundColor: '#f5f6f7', borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 5, paddingHorizontal: 11, marginBottom: 10, fontSize: 22, textAlign: 'center', letterSpacing: 8, color: '#1c1e21' },
  
  timerWrapper: { marginBottom: 15, alignItems: 'center' },
  timerText: { fontSize: 14, color: '#1877f2', fontWeight: '600' },
  timerExpiredText: { color: '#ce1212' },

  confirmButton: { backgroundColor: '#1877f2', width: '100%', paddingVertical: 12, borderRadius: 6, alignItems: 'center', marginTop: 5 },
  disabledButton: { backgroundColor: '#ccd0d5' },
  confirmButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  
  resendWrapper: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  resendLabel: { fontSize: 14, color: '#606770' },
  resendLinkText: { fontSize: 14, color: '#1877f2', fontWeight: 'bold' },
  disabledResendLink: { color: '#8d949e', opacity: 0.6 },
  
  cancelLink: { marginTop: 15, alignSelf: 'center' },
  cancelLinkText: { color: '#606770', fontSize: 14 }
});