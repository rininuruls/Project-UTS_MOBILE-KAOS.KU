import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { Rating } from '@/components/ui/rating';
import { useCart } from '@/context/CartContext';
import { mockProducts, mockReviews } from '@/data/products';
import { Color, Size } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const product = mockProducts.find((p) => p.id === id);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'faqs'>('details');

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const images = product.images || [product.image];
  const relatedProducts = mockProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    alert('Added to cart!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.logo}>KAOS.KU</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Ionicons name="search" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/cart')}>
              <Ionicons name="cart-outline" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="person-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Breadcrumb */}
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Home</Text>
          <Ionicons name="chevron-forward" size={16} color="#999" />
          <Text style={styles.breadcrumbText}>Shop</Text>
          <Ionicons name="chevron-forward" size={16} color="#999" />
          <Text style={styles.breadcrumbText}>Men</Text>
          <Ionicons name="chevron-forward" size={16} color="#999" />
          <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>
            T-shirts
          </Text>
        </View>

        {/* Image Gallery */}
        <View style={styles.imageSection}>
          <Image
            source={{ uri: images[selectedImageIndex] }}
            style={styles.mainImage}
            resizeMode="cover"
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.thumbnailContainer}
          >
            {images.map((image, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.thumbnail,
                  selectedImageIndex === index && styles.thumbnailActive,
                ]}
                onPress={() => setSelectedImageIndex(index)}
              >
                <Image
                  source={{ uri: image }}
                  style={styles.thumbnailImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <View style={styles.ratingRow}>
            <Rating rating={product.rating} size={16} showNumber={false} />
            <Text style={styles.ratingText}>{product.rating}/5</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>Rp{product.price.toLocaleString('id-ID')}</Text>
          </View>
          <Text style={styles.description}>{product.description}</Text>

          {/* Color Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pilih Warna</Text>
            <View style={styles.colorOptions}>
              {product.colors.map((color) => (
                <TouchableOpacity
                  key={color.name}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color.hex },
                    selectedColor?.name === color.name && styles.colorOptionSelected,
                  ]}
                  onPress={() => setSelectedColor(color)}
                >
                  {selectedColor?.name === color.name && (
                    <Ionicons
                      name="checkmark"
                      size={16}
                      color={color.hex === '#FFFFFF' ? '#000' : '#fff'}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Size Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pilih Ukuran</Text>
            <View style={styles.sizeOptions}>
              {product.sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeOption,
                    selectedSize === size && styles.sizeOptionSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeOptionText,
                      selectedSize === size && styles.sizeOptionTextSelected,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quantity and Add to Cart */}
          <View style={styles.actionsRow}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={20} color="#000" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={20} color="#000" />
              </TouchableOpacity>
            </View>
            <Button
              title="Tambah ke Keranjang"
              onPress={handleAddToCart}
              style={styles.addToCartButton}
            />
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'details' && styles.tabActive]}
              onPress={() => setActiveTab('details')}
            >
              <Text style={[styles.tabText, activeTab === 'details' && styles.tabTextActive]}>
                Detail Produk
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'reviews' && styles.tabActive]}
              onPress={() => setActiveTab('reviews')}
            >
              <Text style={[styles.tabText, activeTab === 'reviews' && styles.tabTextActive]}>
                Rating & Ulasan
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'faqs' && styles.tabActive]}
              onPress={() => setActiveTab('faqs')}
            >
              <Text style={[styles.tabText, activeTab === 'faqs' && styles.tabTextActive]}>
                FAQ
              </Text>
            </TouchableOpacity>
          </View>

          {/* Tab Content */}
          {activeTab === 'details' && (
            <View style={styles.tabContent}>
              <Text style={styles.detailsText}>{product.description}</Text>
            </View>
          )}

          {activeTab === 'reviews' && (
            <View style={styles.tabContent}>
              <View style={styles.reviewsHeader}>
                <Text style={styles.reviewsTitle}>
                  Semua Ulasan ({mockReviews.length})
                </Text>
                <Button
                  title="Tulis Ulasan"
                  variant="outline"
                  size="small"
                  icon={<Ionicons name="create-outline" size={16} color="#000" />}
                  onPress={() => alert('Fitur tulis ulasan akan segera hadir!')}
                />
              </View>
              {mockReviews.map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Rating rating={review.rating} size={14} showNumber={false} />
                    <Text style={styles.reviewName}>
                      {review.userName}
                      {review.verified && (
                        <Ionicons name="checkmark-circle" size={16} color="#00C853" />
                      )}
                    </Text>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                  <Text style={styles.reviewDate}>Diposting pada {review.date}</Text>
                </View>
              ))}
              <Button
                title="Muat Lebih Banyak Ulasan"
                variant="outline"
                style={styles.loadMoreButton}
                onPress={() => alert('Fitur muat lebih banyak ulasan akan segera hadir!')}
              />
            </View>
          )}

          {activeTab === 'faqs' && (
            <View style={styles.tabContent}>
              <Text style={styles.faqText}>Pertanyaan yang Sering Diajukan akan segera hadir...</Text>
            </View>
          )}

          {/* You Might Also Like */}
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>Anda Mungkin Juga Suka</Text>
            <View style={styles.relatedGrid}>
              {relatedProducts.map((relatedProduct) => (
                <View key={relatedProduct.id} style={styles.relatedItem}>
                  <ProductCard product={relatedProduct} />
                </View>
              ))}
            </View>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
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
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#999',
  },
  breadcrumbActive: {
    color: '#000',
  },
  imageSection: {
    padding: 20,
  },
  mainImage: {
    width: '100%',
    height: width - 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  thumbnailContainer: {
    marginTop: 12,
  },
  thumbnail: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: '#000',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  productInfo: {
    padding: 20,
  },
  productName: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 24,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#FFE5E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 62,
  },
  discountText: {
    color: '#FF3333',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  colorOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  colorOptionSelected: {
    borderWidth: 2,
    borderColor: '#000',
  },
  sizeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeOption: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 62,
    backgroundColor: '#f5f5f5',
  },
  sizeOptionSelected: {
    backgroundColor: '#000',
  },
  sizeOptionText: {
    fontSize: 14,
    color: '#000',
  },
  sizeOptionTextSelected: {
    color: '#fff',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 62,
    padding: 4,
  },
  quantityButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 20,
  },
  addToCartButton: {
    flex: 1,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#000',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  tabTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  tabContent: {
    marginBottom: 32,
  },
  detailsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  reviewsTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  reviewCard: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 16,
  },
  reviewHeader: {
    marginBottom: 12,
  },
  reviewName: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },
  reviewComment: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  loadMoreButton: {
    marginTop: 8,
  },
  faqText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingVertical: 40,
  },
  relatedSection: {
    marginTop: 32,
  },
  relatedTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  relatedItem: {
    width: '50%',
    paddingHorizontal: 8,
  },
});