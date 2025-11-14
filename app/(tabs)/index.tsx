import { Button } from '@/components/ui/button';
import MenuDrawer from '@/components/ui/menu-drawer';
import { ProductCard } from '@/components/ui/product-card';
import { mockProducts } from '@/data/products';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  const newArrivals = mockProducts.slice(0, 4);
  const topSelling = mockProducts.slice(4, 6);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Ionicons name="menu" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.logo}>KAOS.KU</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => router.push('/products' as any)}>
              <Ionicons name="search" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/cart' as any)}>
              <Ionicons name="cart-outline" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/profile' as any)}>
              <Ionicons name="person-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <Text style={styles.promoText}>
            Sign up and get 20% off to your first order.{' '}
            <Text style={styles.promoLink}>Sign Up Now</Text>
          </Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            POLBUSHT{'\n'}STUDIO
          </Text>
          <Text style={styles.heroSubtitle}>
            Fashion &{'\n'}Printing Showcase
          </Text>
          <Text style={styles.heroDescription}>
            aplikasi katalog digital yang menampilkan berbagai koleksi baju sablon kreatif dari Polbusht Studio memudahkanmu menjelajahi desain, memilih model, dan mendapatkan inspirasi dari karya sablon terkini.
          </Text>
          <Button
            title="Belanja Sekarang"
            onPress={() => router.push('/products' as any)}
            style={styles.heroButton}
          />
          
          {/* Stats */}
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>200+</Text>
              <Text style={styles.statLabel}>Brand Internasional</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2,000+</Text>
              <Text style={styles.statLabel}>Produk Berkualitas</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>30,000+</Text>
              <Text style={styles.statLabel}>Pelanggan Puas</Text>
            </View>
          </View>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>KOLEKSI TERBARU</Text>
          <View style={styles.productGrid}>
            {newArrivals.map((product) => (
              <View key={product.id} style={styles.productItem}>
                <ProductCard product={product} />
              </View>
            ))}
          </View>
          <Button
            title="Lihat Semua"
            onPress={() => router.push('/products' as any)}
            variant="outline"
            style={styles.viewAllButton}
          />
        </View>

        {/* Top Selling */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PALING LARIS</Text>
          <View style={styles.productGrid}>
            {topSelling.map((product) => (
              <View key={product.id} style={styles.productItem}>
                <ProductCard product={product} />
              </View>
            ))}
          </View>
          <Button
            title="Lihat Semua"
            onPress={() => router.push('/products' as any)}
            variant="outline"
            style={styles.viewAllButton}
          />
        </View>

        {/* Browse by Dress Style */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>JELAJAHI GAYA KAOS</Text>
          <View style={styles.categoryGrid}>
            <TouchableOpacity
              style={[styles.categoryCard, styles.categoryCardLarge]}
              onPress={() => router.push('/products?category=casual' as any)}
            >
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=200&fit=crop' }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryText}>Kasual</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.categoryCard, styles.categoryCardLarge]}
              onPress={() => router.push('/products?category=formal' as any)}
            >
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=200&fit=crop' }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryText}>Formal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Happy Customers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>OUR HAPPY CUSTOMERS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.reviewCard}>
              <View style={styles.reviewStars}>
                {[...Array(5)].map((_, i) => (
                  <Ionicons key={i} name="star" size={16} color="#FFC107" />
                ))}
              </View>
              <Text style={styles.reviewName}>RINI NG.</Text>
              <Text style={styles.reviewText}>
                "I'm blown away by the quality and style of the clothes I purchased from Kaos.ku. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
              </Text>
            </View>
          </ScrollView>
        </View>
      </ScrollView>

      {/* Menu Drawer */}
      <MenuDrawer visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 48,
  },
  logo: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  promoBanner: {
    backgroundColor: '#000',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  promoText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  promoLink: {
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  hero: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    backgroundColor: '#f5f5f5',
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '900',
    lineHeight: 54,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
    lineHeight: 20,
  },
  heroButton: {
    marginBottom: 32,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#ddd',
    marginHorizontal: 8,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 24,
    textTransform: 'uppercase',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  productItem: {
    width: '50%',
    paddingHorizontal: 8,
  },
  viewAllButton: {
    marginTop: 16,
  },
  categoryGrid: {
    gap: 16,
  },
  categoryCard: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    position: 'relative',
  },
  categoryCardLarge: {
    height: 200,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryText: {
    position: 'absolute',
    top: 20,
    left: 20,
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  reviewCard: {
    width: 300,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginRight: 16,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 12,
  },
  reviewName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  reviewText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
