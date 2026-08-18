import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function FeedDashboardScreen() {
  const [showLeftBar, setShowLeftBar] = useState(false);
  const [showRightBar, setShowRightBar] = useState(false);

  // ১. ইনপুট, ছবি এবং পোস্টের ডাটা ধরে রাখার স্টেট
  const [postText, setPostText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [posts, setPosts] = useState([
    {
      id: '1',
      author: 'Ruhul Amin',
      content: 'রেসপন্সিভ মেনুবার এবং ভাসমান সাইডবার লেআউট সফলভাবে তৈরি করা হয়েছে!',
      image: null,
      likesCount: 12,
      isLiked: false,
      commentsCount: 3,
      sharesCount: 1,
    },
  ]);

  // ২. গ্যালারি থেকে ছবি সিলেক্ট করা
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // ৩. নতুন পোস্ট তৈরির ফাংশন
  const handleCreatePost = () => {
    if (!postText.trim() && !selectedImage) {
      alert('অনুগ্রহ করে কিছু লিখুন অথবা একটি ছবি সিলেক্ট করুন!');
      return;
    }

    const newPost = {
      id: Date.now().toString(),
      author: 'Ruhul Amin',
      content: postText.trim(),
      image: selectedImage,
      likesCount: 0,
      isLiked: false,
      commentsCount: 0,
      sharesCount: 0,
    };

    setPosts([newPost, ...posts]);
    setPostText('');
    setSelectedImage(null);
  };

  // 🖒 লাইক টগল হ্যান্ডলার
  const handleLike = (id) => {
    setPosts(
      posts.map((post) => {
        if (post.id === id) {
          const isLikedNow = !post.isLiked;
          return {
            ...post,
            isLiked: isLikedNow,
            likesCount: isLikedNow ? post.likesCount + 1 : post.likesCount - 1,
          };
        }
        return post;
      })
    );
  };

  // 🔄 শেয়ার করার হ্যান্ডলার
  const handleShare = (id) => {
    setPosts(
      posts.map((post) => {
        if (post.id === id) {
          return { ...post, sharesCount: post.sharesCount + 1 };
        }
        return post;
      })
    );
    alert('পোস্টটি সফলভাবে শেয়ার করা হয়েছে!');
  };

  return (
    <View style={styles.mainContainer}>
      
      {/* ================= ১. টপ ফিক্সড মেনুবার ================= */}
      <View style={styles.topMenuBar}>
        <View style={styles.leftHeader}>
          <Text style={styles.logoText}>Suchona</Text>
          <TextInput style={styles.searchBar} placeholder="Search..." placeholderTextColor="#8e8e93" />
        </View>

        <View style={styles.centerNav}>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Home</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Shorts</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Videos</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Job Media</Text></TouchableOpacity>
        </View>

        <View style={styles.rightHeader}>
          <TouchableOpacity style={styles.iconButton}><Text style={styles.iconText}>💬</Text></TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}><Text style={styles.iconText}>🔔</Text></TouchableOpacity>
        </View>
      </View>

      {/* ================= ২. নিচের মূল কন্টেন্ট এরিয়া ================= */}
      <View style={styles.contentWrapper}>

        {/* বামপাশের সাইডবার ট্রিগার */}
        <TouchableOpacity style={styles.sideTrigger} onPress={() => setShowLeftBar(!showLeftBar)}>
          <Text style={styles.triggerText}>{showLeftBar ? "◀" : "▶"}</Text>
        </TouchableOpacity>

        {/* ভাসমান বাম সাইডবার */}
        {showLeftBar && (
          <View style={styles.floatingLeftBar}>
            <Text style={styles.sidebarTitle}>Left Menu</Text>
            <TouchableOpacity style={styles.sidebarItem}><Text>Profile Link</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Friends List</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Groups</Text></TouchableOpacity>
          </View>
        )}

        {/* ================= মাঝখানের মূল পোস্ট এরিয়া ================= */}
        <ScrollView style={styles.scrollViewFlex} contentContainerStyle={styles.centerFeed} showsVerticalScrollIndicator={false}>
          
          {/* 📝 পোস্ট করার বক্স */}
          <View style={styles.createPostBox}>
            <View style={styles.inputRow}>
              <TextInput 
                style={styles.postInput} 
                placeholder="What's on your mind, Ruhul Amin?" 
                placeholderTextColor="#65676b"
                value={postText}
                onChangeText={setPostText}
                multiline
              />
              
              <TouchableOpacity style={styles.imagePickButton} onPress={pickImage}>
                <Text style={{ fontSize: 20 }}>🖼️</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.postButton} onPress={handleCreatePost}>
                <Text style={styles.postButtonText}>Post</Text>
              </TouchableOpacity>
            </View>

            {/* ছবির প্রিভিউ */}
            {selectedImage && (
              <View style={styles.previewContainer}>
                <Image source={{ uri: selectedImage }} style={styles.previewImage} />
                <TouchableOpacity style={styles.removeImageBtn} onPress={() => setSelectedImage(null)}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 📢 পোস্ট ফিড ডিসপ্লে (লাইক, কমেন্ট ও শেয়ার সহ) */}
          {posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <Text style={styles.postAuthor}>{post.author}</Text>
              {post.content ? <Text style={styles.postContent}>{post.content}</Text> : null}
              
              {post.image && (
                <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />
              )}

              {/* 📊 কাউন্ট/স্ট্যাটাস সেকশন (লাইক, কমেন্ট ও শেয়ারের সংখ্যা) */}
              <View style={styles.statsRow}>
                <Text style={styles.statsText}>👍 {post.likesCount}</Text>
                <View style={styles.rightStats}>
                  <Text style={styles.statsText}>{post.commentsCount} Comments</Text>
                  <Text style={styles.statsText}> • </Text>
                  <Text style={styles.statsText}>{post.sharesCount} Shares</Text>
                </View>
              </View>

              <View style={styles.divider} />

              {/* 🔘 বাটন সেকশন: Like, Comment, Share */}
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.actionButton} onPress={() => handleLike(post.id)}>
                  <Text style={[styles.actionText, post.isLiked && styles.likedText]}>
                    {post.isLiked ? '👍 Liked' : '👍 Like'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionText}>💬 Comment</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={() => handleShare(post.id)}>
                  <Text style={styles.actionText}>🔄 Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

        </ScrollView>

        {/* ডানপাশের সাইডবার ট্রিগার */}
        <TouchableOpacity style={styles.sideTrigger} onPress={() => setShowRightBar(!showRightBar)}>
          <Text style={styles.triggerText}>{showRightBar ? "▶" : "◀"}</Text>
        </TouchableOpacity>

        {/* ভাসমান ডান সাইডবার */}
        {showRightBar && (
          <View style={styles.floatingRightBar}>
            <Text style={styles.sidebarTitle}>Right Menu</Text>
            <TouchableOpacity style={styles.sidebarItem}><Text>Active Contacts</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Pages You Manage</Text></TouchableOpacity>
          </View>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f0f2f5' },
  topMenuBar: {
    height: 60,
    width: '100%',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: '#e4e6eb',
    zIndex: 10,
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    maxWidth: 300,
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1877f2',
  },
  searchBar: {
    backgroundColor: '#f0f2f5',
    height: 38,
    paddingHorizontal: 12,
    borderRadius: 20,
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  centerNav: {
    flexDirection: 'row',
    justify: 'center',
    alignItems: 'center',
    gap: 12,
    flex: 2,
  },
  navItem: {
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  navText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#65676b',
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justify: 'flex-end',
    gap: 10,
    flex: 1,
  },
  iconButton: { backgroundColor: '#e4e6eb', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  iconText: { fontSize: 18 },
  contentWrapper: { flex: 1, flexDirection: 'row', position: 'relative' },
  sideTrigger: { width: 20, height: '100%', backgroundColor: '#e4e6eb', justifyContent: 'center', alignItems: 'center', zIndex: 5 },
  triggerText: { fontSize: 12, color: '#4b4f56', fontWeight: 'bold' },
  floatingLeftBar: { position: 'absolute', left: 20, top: 0, bottom: 0, width: 220, backgroundColor: '#fff', borderRightWidth: 1, borderColor: '#e4e6eb', padding: 15, zIndex: 4 },
  floatingRightBar: { position: 'absolute', right: 20, top: 0, bottom: 0, width: 220, backgroundColor: '#fff', borderLeftWidth: 1, borderColor: '#e4e6eb', padding: 15, zIndex: 4 },
  sidebarTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#1c1e21' },
  sidebarItem: { paddingVertical: 10, borderBottomWidth: 1, borderColor: '#f0f2f5' },
  scrollViewFlex: { flex: 1 },
  centerFeed: { alignItems: 'center', paddingVertical: 20, paddingHorizontal: 15 },
  
  // 📝 পোস্ট করার বক্স
  createPostBox: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  postInput: { flex: 1, backgroundColor: '#f0f2f5', borderRadius: 20, paddingHorizontal: 15, minHeight: 40, color: '#000' },
  imagePickButton: { padding: 8, backgroundColor: '#f0f2f5', borderRadius: 20 },
  postButton: { backgroundColor: '#1877f2', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 15 },
  postButtonText: { color: '#fff', fontWeight: 'bold' },
  previewContainer: { marginTop: 10, position: 'relative', width: 100, height: 100 },
  previewImage: { width: 100, height: 100, borderRadius: 8 },
  removeImageBtn: { position: 'absolute', top: 5, right: 5, backgroundColor: 'rgba(0,0,0,0.6)', width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },

  // 📢 পোস্ট কার্ডের স্টাইল
  postCard: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1 },
  postAuthor: { fontSize: 16, fontWeight: 'bold', color: '#1c1e21', marginBottom: 8 },
  postContent: { fontSize: 15, color: '#050505', lineHeight: 20, marginBottom: 10 },
  postImage: { width: '100%', height: 280, borderRadius: 8, marginTop: 5, marginBottom: 10 },

  // 📊 লাইক, কমেন্ট ও শেয়ার স্ট্যাটাসের স্টাইল
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  rightStats: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 13, color: '#65676b' },
  divider: { height: 1, backgroundColor: '#e4e6eb', marginVertical: 4 },

  // 🔘 লাইক, কমেন্ট, শেয়ার বাটনের স্টাইল
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 },
  actionButton: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 4 },
  actionText: { fontSize: 14, fontWeight: '600', color: '#65676b' },
  likedText: { color: '#1877f2', fontWeight: 'bold' }, // লাইক দিলে লেখা নীল হয়ে যাবে
});