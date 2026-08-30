// React এবং প্রয়োজনীয় Hooks ইমপোর্ট করা (স্টেট ও লাইফসাইকেল ম্যানেজমেন্টের জন্য)
import React, { useState, useEffect } from 'react'; 

// React Native এর UI উপাদানগুলো ইমপোর্ট করা
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Modal, 
  Platform, 
  Alert,
  ActivityIndicator
} from 'react-native'; 

// আইকন ব্যবহারের জন্য Expo Vector Icons ইমপোর্ট করা
import { Ionicons } from '@expo/vector-icons'; 

// মোবাইল থেকে ছবি সিলেক্ট করার জন্য Expo ImagePicker ইমপোর্ট করা
import * as ImagePicker from 'expo-image-picker'; 

// নেভিগেশন বা পেজ চেঞ্জ করার জন্য Expo Router ইমপোর্ট করা
import { useRouter } from 'expo-router'; 

// 🌐 আপনার ব্যাকএন্ড সার্ভারের URL লিংক
const API_BASE_URL = 'http://192.168.0.105:5000/api/posts';

export default function FeedDashboardScreen() {
  const router = useRouter(); // নেভিগেশন অবজেক্ট ইনিশিয়ালাইজ করা

  // 🔘 বাম ও ডানপাশের সাইডবার হাইড/শো করার স্টেট
  const [showLeftBar, setShowLeftBar] = useState(false);
  const [showRightBar, setShowRightBar] = useState(false);

  // ⚙️ প্রফাইল এডিট মডাল ও সেটিংস মেনু হাইড/শো করার স্টেট
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 👤 ইউজারের তথ্য ধারণ করার স্টেট
  const [displayName, setDisplayName] = useState('Ruhul Amin');
  const [bio, setBio] = useState('আপনার বায়ো বা স্ট্যাটাস লিখুন...');
  const [profileImage, setProfileImage] = useState(null);
  const [profileCover, setProfileCover] = useState(null);

  // 📝 নতুন পোস্ট তৈরি এবং পোস্ট তালিকার স্টেট
  const [postText, setPostText] = useState(''); // ইনপুট বক্সের টেক্সট
  const [selectedImage, setSelectedImage] = useState(null); // নতুন পোস্টে সিলেক্ট করা ছবি
  const [posts, setPosts] = useState([]); // সার্ভার থেকে আসা সকল পোস্টের লিস্ট
  const [isLoading, setIsLoading] = useState(false); // লোডিং ইন্ডিকেটর স্টেট

  // 🚪 অ্যাপ থেকে লগআউট হওয়ার ফাংশন
  const handleSignOut = () => {
    setIsSettingsOpen(false); // সেটিংস অফ করা
    router.replace('/'); // হোম/লগইন পেজে পাঠিয়ে দেওয়া
  };

  // 🔄 স্ক্রিন লোড হওয়ার সাথে সাথে সার্ভার থেকে পোস্ট নিয়ে আসা
  useEffect(() => {
    fetchPosts();
  }, []);

  // 📡 সার্ভার থেকে পোস্ট নিয়ে আসার ফাংশন
  const fetchPosts = async () => {
    try {
      setIsLoading(true); // লোডিং শুরু
      const response = await fetch(API_BASE_URL); // API তে GET রিকোয়েস্ট
      const data = await response.json(); // রেসপন্স JSON এ পরিবর্তন করা
      if (data.success) {
        setPosts(data.posts); // পোস্টে ডাটা সেভ করা
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setIsLoading(false); // লোডিং শেষ
    }
  };

  // 🖼️ পোস্টের জন্য ছবি সিলেক্ট করার ফাংশন
  const pickPostImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // শুধু ছবি
      allowsEditing: true, // এডিট/ক্রপ করার অনুমতি
      quality: 0.8, // ছবির কোয়ালিটি
    });
    if (!result.canceled) setSelectedImage(result.assets[0].uri); // ছবির URI সেভ করা
  };

  // 👤 প্রোফাইল ছবি সিলেক্ট করার ফাংশন
  const pickProfileImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1], // স্কয়ার ক্রপ
      quality: 0.8,
    });
    if (!result.canceled) setProfileImage(result.assets[0].uri);
  };

  // 🖼️ কভার ছবি সিলেক্ট করার ফাংশন
  const pickCoverImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9], // ওয়াইড ক্রপ
      quality: 0.8,
    });
    if (!result.canceled) setProfileCover(result.assets[0].uri);
  };

  // 🚀 নতুন পোস্ট সার্ভারে পাঠানোর ফাংশন
  const handleCreatePost = async () => {
    // টেক্সট বা ছবি কোনটাই না থাকলে অ্যালার্ট দেওয়া
    if (!postText.trim() && !selectedImage) {
      const msg = 'অনুগ্রহ করে কিছু লিখুন অথবা একটি ছবি সিলেক্ট করুন!';
      Platform.OS === 'web' ? alert(msg) : Alert.alert('সতর্কতা', msg);
      return;
    }

    try {
      // ব্যাকএন্ডে POST রিকোয়েস্ট পাঠানো
      const response = await fetch(`${API_BASE_URL}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: displayName,
          content: postText.trim(),
          image: selectedImage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPosts((prevPosts) => [data.post, ...prevPosts]); // নতুন পোস্ট সবার উপরে যুক্ত করা
        setPostText(''); // ইনপুট খালি করা
        setSelectedImage(null); // সিলেক্ট করা ছবি মুছে দেওয়া
      } else {
        alert('পোস্ট সেভ করা যায়নি!');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('সার্ভারে সমস্যা হয়েছে!');
    }
  };

  // 👍 লাইক হ্যান্ডেল করার ফাংশন
  const handleLike = (id) => {
    setPosts(
      posts.map((post) => {
        const postId = post._id || post.id;
        if (postId === id) {
          const isLikedNow = !post.isLiked;
          return {
            ...post,
            isLiked: isLikedNow, // টগল লাইক
            likesCount: isLikedNow ? post.likesCount + 1 : Math.max(0, post.likesCount - 1), // সংখ্যা বাড়ানো/কমানো
          };
        }
        return post;
      })
    );
  };

  // 🔄 শেয়ার করার ফাংশন
  const handleShare = (id) => {
    setPosts(
      posts.map((post) => {
        const postId = post._id || post.id;
        if (postId === id) {
          return { ...post, sharesCount: post.sharesCount + 1 }; // শেয়ার সংখ্যা ১ বাড়ানো
        }
        return post;
      })
    );
    const msg = 'পোস্টটি সফলভাবে শেয়ার করা হয়েছে!';
    Platform.OS === 'web' ? alert(msg) : Alert.alert('সফল', msg);
  };

  return (
    <View style={styles.mainContainer}>
      
      {/* ================= ১. উপরে নেভিগেশন বার ================= */}
      <View style={styles.topMenuBar}>
        {/* লোগো ও সার্চ বক্স */}
        <View style={styles.leftHeader}>
          <Text style={styles.logoText}>Suchona</Text>
          <TextInput style={styles.searchBar} placeholder="Search..." placeholderTextColor="#8e8e93" />
        </View>

        {/* মাঝের নেভিগেশন আইটেম */}
        <View style={styles.centerNav}>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Home</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Shorts</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Videos</Text></TouchableOpacity>
          <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>Job Media</Text></TouchableOpacity>
        </View>

        {/* ডানপাশের নোটিফিকেশন ও সেটিংস আইকন */}
        <View style={styles.rightHeader}>
          <TouchableOpacity style={styles.iconButton}><Ionicons name="chatbubbles-outline" size={20} color="#1c1e21" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}><Ionicons name="notifications-outline" size={20} color="#1c1e21" /></TouchableOpacity>
          {/* সেটিংস মেনু ওপেন বা ক্লোজ করা */}
          <TouchableOpacity style={styles.iconButton} onPress={() => setIsSettingsOpen(!isSettingsOpen)}>
            <Ionicons name="settings-outline" size={20} color="#1c1e21" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ⚙️ সেটিংস আইকনে ক্লিক করলে পপ-আপ ড্রপডাউন মেনু */}
      {isSettingsOpen && (
        <View style={styles.settingsMenu}>
          <TouchableOpacity style={styles.menuItem} onPress={() => { setIsEditModalVisible(true); setIsSettingsOpen(false); }}>
            <Ionicons name="create-outline" size={18} color="#1c1e21" />
            <Text style={styles.menuText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.menuItem, styles.signOutItem]} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={18} color="#ce1212" />
            <Text style={[styles.menuText, { color: '#ce1212' }]}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ================= ২. মূল বডি / মেইন কন্টেন্ট ================= */}
      <View style={styles.contentWrapper}>

        {/* বামপাশের সাইডবার ওপেন/ক্লোজ করার বাটান */}
        <TouchableOpacity style={styles.sideTrigger} onPress={() => setShowLeftBar(!showLeftBar)}>
          <Text style={styles.triggerText}>{showLeftBar ? "◀" : "▶"}</Text>
        </TouchableOpacity>

        {/* বাম সাইডবার */}
        {showLeftBar && (
          <View style={styles.floatingLeftBar}>
            <Text style={styles.sidebarTitle}>Left Menu</Text>
            <TouchableOpacity style={styles.sidebarItem}><Text>Profile Link</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Friends List</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Groups</Text></TouchableOpacity>
          </View>
        )}

        {/* সেন্ট্রাল ফিড (স্ক্রোল করা যাবে) */}
        <ScrollView style={styles.scrollViewFlex} contentContainerStyle={styles.centerFeed} showsVerticalScrollIndicator={false}>
          
          {/* 👤 ইউজার প্রোফাইল কার্ড */}
          <View style={styles.profileCard}>
            {/* কভার ছবি */}
            <TouchableOpacity style={styles.coverWrapper} onPress={pickCoverImage}>
              {profileCover ? (
                <Image source={{ uri: profileCover }} style={styles.coverImage} />
              ) : (
                <View style={styles.bannerPlaceholder}>
                  <Text style={styles.coverText}>Click to add Cover Photo</Text>
                </View>
              )}
            </TouchableOpacity>

            {/* প্রোফাইল পিকচার */}
            <View style={styles.avatarWrapper}>
              <TouchableOpacity style={styles.avatarContainer} onPress={pickProfileImage}>
                {profileImage ? (
                  <Image source={{ uri: profileImage }} style={styles.avatar} />
                ) : (
                  <Ionicons name="person" size={45} color="#ccd0d5" />
                )}
              </TouchableOpacity>
              <TouchableOpacity style={styles.cameraBadge} onPress={pickProfileImage}>
                <Ionicons name="camera" size={14} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* ইউজারের নাম ও বায়ো */}
            <View style={styles.userInfoContainer}>
              <Text style={styles.userName}>{displayName}</Text>
              <Text style={styles.userBio}>{bio}</Text>
            </View>
          </View>

          {/* 📝 পোস্ট করার ইনপুট বক্স */}
          <View style={styles.createPostBox}>
            <View style={styles.inputRow}>
              <TextInput 
                style={styles.postInput} 
                placeholder={`What's on your mind, ${displayName}?`} 
                placeholderTextColor="#65676b"
                value={postText}
                onChangeText={setPostText} // টাইপ করলে স্টেট আপডেট হবে
                multiline
              />
              
              {/* ছবির আইকন বাটন */}
              <TouchableOpacity style={styles.imagePickButton} onPress={pickPostImage}>
                <Ionicons name="image-outline" size={22} color="#45bd62" />
              </TouchableOpacity>

              {/* পোস্ট বাটন */}
              <TouchableOpacity style={styles.postButton} onPress={handleCreatePost}>
                <Text style={styles.postButtonText}>Post</Text>
              </TouchableOpacity>
            </View>

            {/* সিলেক্ট করা ছবি প্রিভিউ দেখানোর জন্য */}
            {selectedImage && (
              <View style={styles.previewContainer}>
                <Image source={{ uri: selectedImage }} style={styles.previewImage} />
                <TouchableOpacity style={styles.removeImageBtn} onPress={() => setSelectedImage(null)}>
                  <Text style={{ color: '#fff', fontWeight: 'bold' }}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 📢 পোস্টের তালিকা প্রদর্শন করা */}
          {isLoading ? (
            <ActivityIndicator size="large" color="#1877f2" style={{ marginTop: 20 }} /> // ডাটা লোড হলে স্পিনার দেখাবে
          ) : (
            posts.map((post) => {
              const postId = post._id || post.id;
              return (
                <View key={postId} style={styles.postCard}>
                  <Text style={styles.postAuthor}>{post.author}</Text>
                  {post.content ? <Text style={styles.postContent}>{post.content}</Text> : null}
                  
                  {/* পোস্টের ছবি থাকলে দেখাবে */}
                  {post.image && (
                    <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />
                  )}

                  {/* লাইক ও কমেন্ট কাউন্টার */}
                  <View style={styles.statsRow}>
                    <Text style={styles.statsText}>👍 {post.likesCount || 0}</Text>
                    <View style={styles.rightStats}>
                      <Text style={styles.statsText}>{post.comments?.length || 0} Comments</Text>
                      <Text style={styles.statsText}> • </Text>
                      <Text style={styles.statsText}>{post.sharesCount || 0} Shares</Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* লাইক, কমেন্ট ও শেয়ার এর বাটন */}
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleLike(postId)}>
                      <Text style={[styles.actionText, post.isLiked && styles.likedText]}>
                        {post.isLiked ? '👍 Liked' : '👍 Like'}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                      <Text style={styles.actionText}>💬 Comment</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton} onPress={() => handleShare(postId)}>
                      <Text style={styles.actionText}>🔄 Share</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}

        </ScrollView>

        {/* ডানপাশের সাইডবার ওপেন/ক্লোজ করার বাটান */}
        <TouchableOpacity style={styles.sideTrigger} onPress={() => setShowRightBar(!showRightBar)}>
          <Text style={styles.triggerText}>{showRightBar ? "▶" : "◀"}</Text>
        </TouchableOpacity>

        {/* ডান সাইডবার */}
        {showRightBar && (
          <View style={styles.floatingRightBar}>
            <Text style={styles.sidebarTitle}>Right Menu</Text>
            <TouchableOpacity style={styles.sidebarItem}><Text>Active Contacts</Text></TouchableOpacity>
            <TouchableOpacity style={styles.sidebarItem}><Text>Pages You Manage</Text></TouchableOpacity>
          </View>
        )}

      </View>

      {/* 🟢 প্রোফাইল এডিট করার পপ-আপ মডাল */}
      <Modal visible={isEditModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                <Ionicons name="close" size={24} color="#606770" />
              </TouchableOpacity>
            </View>

            {/* নাম পরিবর্তন ইনপুট */}
            <Text style={styles.inputLabel}>Profile Name</Text>
            <TextInput
              style={styles.modalInput}
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="আপনার নাম লিখুন"
            />

            {/* বায়ো পরিবর্তন ইনপুট */}
            <Text style={styles.inputLabel}>Bio</Text>
            <TextInput
              style={[styles.modalInput, styles.bioInput]}
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={3}
              placeholder="আপনার সম্পর্কে লিখুন..."
            />

            {/* সেভ বাটন */}
            <TouchableOpacity style={styles.saveBtn} onPress={() => setIsEditModalVisible(false)}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

// 🎨 সিএসএস ডিজাইন (Styles)
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f0f2f5' }, // অ্যাপের মেইন ব্যাকগ্রাউন্ড
  topMenuBar: {
    height: 60,
    width: '100%',
    backgroundColor: '#fff',
    flexDirection: 'row', // পাশাপাশ সাজানো
    justifyContent: 'space-between', // জায়গা সমানভাবে ভাগ করে দেওয়া
    alignItems: 'center', // মাঝখানে সোজা রাখা
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: '#e4e6eb',
    zIndex: 10,
    marginTop: Platform.OS === 'ios' ? 40 : 0, // iOS ফোনের স্ট্যাটাস বারের জন্য জায়গা
  },
  leftHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, maxWidth: 280 },
  logoText: { fontSize: 22, fontWeight: 'bold', color: '#1877f2' },
  searchBar: { backgroundColor: '#f0f2f5', height: 38, paddingHorizontal: 12, borderRadius: 20, flex: 1, fontSize: 14, color: '#000' },
  centerNav: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12, flex: 2 },
  navItem: { paddingVertical: 8, paddingHorizontal: 6 },
  navText: { fontSize: 15, fontWeight: '600', color: '#65676b' },
  rightHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 10, flex: 1 },
  iconButton: { backgroundColor: '#e4e6eb', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  
  settingsMenu: {
    position: 'absolute', // উপরে ভাসমান থাকবে
    top: Platform.OS === 'ios' ? 100 : 60,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    elevation: 5,
    zIndex: 100,
    width: 160
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 8 },
  signOutItem: { borderTopWidth: 1, borderTopColor: '#f0f2f5', marginTop: 4 },
  menuText: { marginLeft: 10, fontSize: 14, fontWeight: '500', color: '#1c1e21' },

  contentWrapper: { flex: 1, flexDirection: 'row', position: 'relative' },
  sideTrigger: { width: 20, height: '100%', backgroundColor: '#e4e6eb', justifyContent: 'center', alignItems: 'center', zIndex: 5 },
  triggerText: { fontSize: 12, color: '#4b4f56', fontWeight: 'bold' },
  floatingLeftBar: { position: 'absolute', left: 20, top: 0, bottom: 0, width: 220, backgroundColor: '#fff', borderRightWidth: 1, borderColor: '#e4e6eb', padding: 15, zIndex: 4 },
  floatingRightBar: { position: 'absolute', right: 20, top: 0, bottom: 0, width: 220, backgroundColor: '#fff', borderLeftWidth: 1, borderColor: '#e4e6eb', padding: 15, zIndex: 4 },
  sidebarTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#1c1e21' },
  sidebarItem: { paddingVertical: 10, borderBottomWidth: 1, borderColor: '#f0f2f5' },
  
  scrollViewFlex: { flex: 1 },
  centerFeed: { alignItems: 'center', paddingVertical: 15, paddingHorizontal: 15 },

  profileCard: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, marginBottom: 15, overflow: 'hidden', elevation: 1 },
  coverWrapper: { height: 120, width: '100%', backgroundColor: '#ccd0d5' },
  coverImage: { width: '100%', height: '100%' },
  bannerPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ccd0d5' },
  coverText: { color: '#606770', fontSize: 12, fontWeight: '600' },
  avatarWrapper: { alignItems: 'center', marginTop: -40 },
  avatarContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e4e6eb', justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#fff' },
  avatar: { width: 74, height: 74, borderRadius: 37 },
  cameraBadge: { position: 'absolute', bottom: 2, right: '40%', backgroundColor: '#1877f2', padding: 5, borderRadius: 12 },
  userInfoContainer: { alignItems: 'center', padding: 12 },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#1c1e21' },
  userBio: { fontSize: 13, color: '#606770', textAlign: 'center', marginTop: 2 },

  createPostBox: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  postInput: { flex: 1, backgroundColor: '#f0f2f5', borderRadius: 20, paddingHorizontal: 15, minHeight: 40, color: '#000' },
  imagePickButton: { padding: 8, backgroundColor: '#e7f3ff', borderRadius: 20 },
  postButton: { backgroundColor: '#1877f2', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 15 },
  postButtonText: { color: '#fff', fontWeight: 'bold' },
  previewContainer: { marginTop: 10, position: 'relative', width: 100, height: 100 },
  previewImage: { width: 100, height: 100, borderRadius: 8 },
  removeImageBtn: { position: 'absolute', top: 5, right: 5, backgroundColor: 'rgba(0,0,0,0.6)', width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },

  postCard: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1 },
  postAuthor: { fontSize: 16, fontWeight: 'bold', color: '#1c1e21', marginBottom: 8 },
  postContent: { fontSize: 15, color: '#050505', lineHeight: 20, marginBottom: 10 },
  postImage: { width: '100%', height: 280, borderRadius: 8, marginTop: 5, marginBottom: 10 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  rightStats: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 13, color: '#65676b' },
  divider: { height: 1, backgroundColor: '#e4e6eb', marginVertical: 4 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 },
  actionButton: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 4 },
  actionText: { fontSize: 14, fontWeight: '600', color: '#65676b' },
  likedText: { color: '#1877f2', fontWeight: 'bold' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '90%', maxWidth: 400, backgroundColor: '#fff', borderRadius: 10, padding: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: 'bold' },
  inputLabel: { fontSize: 14, color: '#606770', marginTop: 10, marginBottom: 5 },
  modalInput: { borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 6, padding: 10, backgroundColor: '#f5f6f7' },
  bioInput: { height: 70, textAlignVertical: 'top' },
  saveBtn: { backgroundColor: '#42b72a', paddingVertical: 10, borderRadius: 6, alignItems: 'center', marginTop: 20 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});