import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Modal, 
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

export default function FeedDashboardScreen() {
  const router = useRouter();
  const [showLeftBar, setShowLeftBar] = useState(false);
  const [showRightBar, setShowRightBar] = useState(false);

  // 👤 ইউজারের তথ্য ও এডিটিং স্টেট
  const [displayName, setDisplayName] = useState('Ruhul Amin');
  const [bio, setBio] = useState('আপনার বায়ো বা স্ট্যাটাস লিখুন...');
  const [profileImage, setProfileImage] = useState(null);
  const [profileCover, setProfileCover] = useState(null);

  // ⚙️ সেটিংস ও প্রোফাইল এডিট মডিউল
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 🚪 সাইন-আউট হ্যান্ডলার
  const handleSignOut = () => {
    setIsSettingsOpen(false);
    router.replace('/');
  };

  // 📝 ইনপুট, ছবি এবং পোস্টের ডাটা ধরে রাখার স্টেট
  const [postText, setPostText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [posts, setPosts] = useState([
    {
      id: '1',
      author: 'Ruhul Amin',
      content: 'সূচনা অ্যাপে সবাইকে স্বাগতম!',
      image: null,
      likesCount: 5,
      isLiked: false,
      commentsCount: 2,
      sharesCount: 1,
    },
  ]);

  // 🖼️ ১. গ্যালারি থেকে পোস্টের ছবি সিলেক্ট করা
  const pickPostImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // 📸 ২. প্রোফাইল পিকচার সিলেক্ট করা
  const pickProfileImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  // 🖼️ ৩. কভার ফটো সিলেক্ট করা
  const pickCoverImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileCover(result.assets[0].uri);
    }
  };

  // 🚀 ৪. নতুন পোস্ট তৈরির ফাংশন
  const handleCreatePost = () => {
    if (!postText.trim() && !selectedImage) {
      alert('অনুগ্রহ করে কিছু লিখুন অথবা একটি ছবি সিলেক্ট করুন!');
      return;
    }

    const newPost = {
      id: Date.now().toString(),
      author: displayName,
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

  // 👍 ৫. লাইক টগল হ্যান্ডলার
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

  // 🔄 ৬. শেয়ার করার হ্যান্ডলার
  const handleShare = (id) => {
    setPosts(
      posts.map((post) => {
        if (post.id === id) {
          return { ...post, sharesCount: post.sharesCount + 1 };
        }
        return post;
      })
    );
    alert('পোস্টটি সফলভাবে শেয়ার করা হয়েছে!');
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
          <TouchableOpacity style={styles.iconButton}><Ionicons name="chatbubbles-outline" size={20} color="#1c1e21" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}><Ionicons name="notifications-outline" size={20} color="#1c1e21" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => setIsSettingsOpen(!isSettingsOpen)}>
            <Ionicons name="settings-outline" size={20} color="#1c1e21" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ⚙️ সেটিংস ড্রপডাউন মেনু */}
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

      {/* ================= ২. মূল কন্টেন্ট এরিয়া ================= */}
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

        {/* ================= মাঝখানের মূল কন্টেন্ট (প্রোফাইল + পোস্ট ফিড) ================= */}
        <ScrollView style={styles.scrollViewFlex} contentContainerStyle={styles.centerFeed} showsVerticalScrollIndicator={false}>
          
          {/* 👤 প্রোফাইল কার্ড */}
          <View style={styles.profileCard}>
            <TouchableOpacity style={styles.coverWrapper} onPress={pickCoverImage}>
              {profileCover ? (
                <Image source={{ uri: profileCover }} style={styles.coverImage} />
              ) : (
                <View style={styles.bannerPlaceholder}>
                  <Text style={styles.coverText}>Click to add Cover Photo</Text>
                </View>
              )}
            </TouchableOpacity>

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

            <View style={styles.userInfoContainer}>
              <Text style={styles.userName}>{displayName}</Text>
              <Text style={styles.userBio}>{bio}</Text>
            </View>
          </View>

          {/* 📝 পোস্ট করার বক্স */}
          <View style={styles.createPostBox}>
            <View style={styles.inputRow}>
              <TextInput 
                style={styles.postInput} 
                placeholder={`What's on your mind, ${displayName}?`} 
                placeholderTextColor="#65676b"
                value={postText}
                onChangeText={setPostText}
                multiline
              />
              
              <TouchableOpacity style={styles.imagePickButton} onPress={pickPostImage}>
                <Ionicons name="image-outline" size={22} color="#45bd62" />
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

          {/* 📢 পোস্ট ফিড ডিসপ্লে */}
          {posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <Text style={styles.postAuthor}>{post.author}</Text>
              {post.content ? <Text style={styles.postContent}>{post.content}</Text> : null}
              
              {post.image && (
                <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />
              )}

              <View style={styles.statsRow}>
                <Text style={styles.statsText}>👍 {post.likesCount}</Text>
                <View style={styles.rightStats}>
                  <Text style={styles.statsText}>{post.commentsCount} Comments</Text>
                  <Text style={styles.statsText}> • </Text>
                  <Text style={styles.statsText}>{post.sharesCount} Shares</Text>
                </View>
              </View>

              <View style={styles.divider} />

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

      {/* 🟢 প্রোফাইল তথ্য এডিট করার পপ-আপ মডাল */}
      <Modal visible={isEditModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                <Ionicons name="close" size={24} color="#606770" />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Profile Name</Text>
            <TextInput
              style={styles.modalInput}
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="আপনার নাম লিখুন"
            />

            <Text style={styles.inputLabel}>Bio</Text>
            <TextInput
              style={[styles.modalInput, styles.bioInput]}
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={3}
              placeholder="আপনার সম্পর্কে লিখুন..."
            />

            <TouchableOpacity 
              style={styles.saveBtn}
              onPress={() => setIsEditModalVisible(false)}
            >
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
    marginTop: Platform.OS === 'ios' ? 40 : 0,
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    maxWidth: 280,
  },
  logoText: { fontSize: 22, fontWeight: 'bold', color: '#1877f2' },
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
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    flex: 2,
  },
  navItem: { paddingVertical: 8, paddingHorizontal: 6 },
  navText: { fontSize: 15, fontWeight: '600', color: '#65676b' },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
    flex: 1,
  },
  iconButton: { backgroundColor: '#e4e6eb', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  
  // সেটিংস ড্রপডাউন
  settingsMenu: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 100 : 60,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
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

  // 👤 প্রোফাইল কার্ড স্টাইল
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

  // 📝 পোস্ট লেখার বক্স
  createPostBox: { width: '100%', maxWidth: 580, backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  postInput: { flex: 1, backgroundColor: '#f0f2f5', borderRadius: 20, paddingHorizontal: 15, minHeight: 40, color: '#000' },
  imagePickButton: { padding: 8, backgroundColor: '#e7f3ff', borderRadius: 20 },
  postButton: { backgroundColor: '#1877f2', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 15 },
  postButtonText: { color: '#fff', fontWeight: 'bold' },
  previewContainer: { marginTop: 10, position: 'relative', width: 100, height: 100 },
  previewImage: { width: 100, height: 100, borderRadius: 8 },
  removeImageBtn: { position: 'absolute', top: 5, right: 5, backgroundColor: 'rgba(0,0,0,0.6)', width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },

  // 📢 পোস্ট কার্ড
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

  // 🟢 মডাল স্টাইল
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