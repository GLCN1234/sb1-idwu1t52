import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, MessageCircle, Share, Bookmark, MoveHorizontal as MoreHorizontal, Play } from 'lucide-react-native';

const { width: screenWidth } = Dimensions.get('window');

const demoVideos = [
  {
    id: '1',
    user: {
      name: 'Amina Pepper Seller',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop',
      verified: true,
      business: 'Food & Spices'
    },
    content: 'Fresh scotch bonnet peppers just harvested! Perfect for your jollof rice 🌶️ Available now at Lagos Island market.',
    thumbnail: 'https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?w=400&h=300&fit=crop',
    likes: 89,
    comments: 12,
    shares: 5,
    time: '2h',
    hashtags: ['#freshpeppers', '#spicy', '#nigerianfood']
  },
  {
    id: '2',
    user: {
      name: 'Ibrahim Shoemaker',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?w=100&h=100&fit=crop',
      verified: true,
      business: 'Fashion & Footwear'
    },
    content: 'Handcrafting these beautiful oxford shoes from scratch. Every stitch matters! ✨ Custom orders available.',
    thumbnail: 'https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?w=400&h=300&fit=crop',
    likes: 156,
    comments: 23,
    shares: 8,
    time: '4h',
    hashtags: ['#handmade', '#leather', '#shoes']
  },
  {
    id: '3',
    user: {
      name: 'Grace Fashion',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?w=100&h=100&fit=crop',
      verified: true,
      business: 'Fashion & Design'
    },
    content: 'New ankara collection dropping soon! Which design is your favorite? 💖 DM for pre-orders.',
    thumbnail: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?w=400&h=300&fit=crop',
    likes: 267,
    comments: 45,
    shares: 12,
    time: '6h',
    hashtags: ['#ankara', '#fashion', '#dress']
  }
];

const topProducts = [
  {
    id: '1',
    title: 'Fresh Scotch Bonnet',
    price: '₦500',
    image: 'https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?w=200&h=200&fit=crop',
    seller: 'Amina'
  },
  {
    id: '2',
    title: 'Leather Oxford Shoes',
    price: '₦25,000',
    image: 'https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?w=200&h=200&fit=crop',
    seller: 'Ibrahim'
  },
  {
    id: '3',
    title: 'Ankara Print Dress',
    price: '₦15,000',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?w=200&h=200&fit=crop',
    seller: 'Grace'
  }
];

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('foryou');

  const PostCard = ({ post }: { post: any }) => (
    <View style={styles.postCard}>
      {/* User Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: post.user.avatar }} style={styles.userAvatar} />
        <View style={styles.userInfo}>
          <View style={styles.userNameRow}>
            <Text style={styles.userName}>{post.user.name}</Text>
            {post.user.verified && <Text style={styles.verifiedBadge}>✓</Text>}
            <Text style={styles.postTime}>• {post.time}</Text>
          </View>
          <Text style={styles.userBusiness}>{post.user.business}</Text>
        </View>
        <Pressable style={styles.moreButton}>
          <MoreHorizontal size={20} color="#666" />
        </Pressable>
      </View>

      {/* Post Content */}
      <Text style={styles.postContent}>{post.content}</Text>

      {/* Hashtags */}
      <View style={styles.hashtagsContainer}>
        {post.hashtags.map((tag: string, index: number) => (
          <Text key={index} style={styles.hashtag}>{tag}</Text>
        ))}
      </View>

      {/* Video Thumbnail */}
      <View style={styles.videoContainer}>
        <Image source={{ uri: post.thumbnail }} style={styles.videoThumbnail} />
        <View style={styles.playButton}>
          <Play size={24} color="#fff" fill="#fff" />
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <Pressable style={styles.actionButton}>
          <Heart size={20} color="#666" />
          <Text style={styles.actionText}>{post.likes}</Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <MessageCircle size={20} color="#666" />
          <Text style={styles.actionText}>{post.comments}</Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Share size={20} color="#666" />
          <Text style={styles.actionText}>{post.shares}</Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Bookmark size={20} color="#666" />
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>VMS</Text>
        <View style={styles.tabContainer}>
          <Pressable 
            style={[styles.tab, activeTab === 'foryou' && styles.activeTab]}
            onPress={() => setActiveTab('foryou')}
          >
            <Text style={[styles.tabText, activeTab === 'foryou' && styles.activeTabText]}>
              For You
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.tab, activeTab === 'following' && styles.activeTab]}
            onPress={() => setActiveTab('following')}
          >
            <Text style={[styles.tabText, activeTab === 'following' && styles.activeTabText]}>
              Following
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Top Products</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScroll}>
            {topProducts.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <Image source={{ uri: product.image }} style={styles.productImage} />
                <Text style={styles.productTitle} numberOfLines={1}>{product.title}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
                <Text style={styles.productSeller}>by {product.seller}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Feed */}
        <View style={styles.feedSection}>
          {demoVideos.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#000',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  productsScroll: {
    paddingLeft: 20,
  },
  productCard: {
    width: 120,
    marginRight: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
  },
  productImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
    marginBottom: 2,
  },
  productSeller: {
    fontSize: 10,
    color: '#666',
  },
  feedSection: {
    paddingHorizontal: 20,
  },
  postCard: {
    backgroundColor: '#fff',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  verifiedBadge: {
    fontSize: 14,
    color: '#1da1f2',
    marginLeft: 4,
  },
  postTime: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  userBusiness: {
    fontSize: 13,
    color: '#666',
  },
  moreButton: {
    padding: 4,
  },
  postContent: {
    fontSize: 15,
    lineHeight: 20,
    color: '#000',
    marginBottom: 8,
  },
  hashtagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  hashtag: {
    fontSize: 14,
    color: '#1da1f2',
    marginRight: 8,
    marginBottom: 4,
  },
  videoContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  videoThumbnail: {
    width: '100%',
    height: 200,
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -20,
    marginLeft: -20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 20,
    padding: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
});