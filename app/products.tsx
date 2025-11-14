import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { mockProducts } from '@/data/products';
import { Size } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProductsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 200]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Size[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  const productsPerPage = 10;
  const totalPages = Math.ceil(mockProducts.length / productsPerPage);

  const filteredProducts = mockProducts.filter((product) => {
    if (params.category && product.category !== params.category) return false;
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    return true;
  });

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const categories = ['T-shirts', 'Shirts'];
  const colors = [
    { name: 'Green', hex: '#00FF00' },
    { name: 'Red', hex: '#FF0000' },
    { name: 'Yellow', hex: '#FFFF00' },
    { name: 'Orange', hex: '#FFA500' },
    { name: 'Cyan', hex: '#00FFFF' },
    { name: 'Blue', hex: '#0000FF' },
    { name: 'Purple', hex: '#800080' },
    { name: 'Pink', hex: '#FF69B4' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' },
  ];
  const sizes: Size[] = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'];
  const dressStyles = ['Casual', 'Formal'];

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const toggleSize = (size: Size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  const applyFilters = () => {
    setShowFilter(false);
    setCurrentPage(1);
  };

  return (
    <SafeAreaView style={styles.container}>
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
        <Text style={styles.breadcrumbText}>Beranda</Text>
        <Ionicons name="chevron-forward" size={16} color="#999" />
        <Text style={styles.breadcrumbText}>{params.category || 'Kasual'}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title and Filter */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>
            {params.category || 'Kasual'}
          </Text>
          <Text style={styles.subtitle}>
            Menampilkan {paginatedProducts.length} dari {filteredProducts.length} Produk
          </Text>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setShowFilter(true)}
          >
            <Ionicons name="options-outline" size={20} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={styles.productsContainer}>
          <View style={styles.productGrid}>
            {paginatedProducts.map((product) => (
              <View key={product.id} style={styles.productItem}>
                <ProductCard product={product} />
              </View>
            ))}
          </View>
        </View>

        {/* Pagination */}
        <View style={styles.pagination}>
          <TouchableOpacity
            style={[styles.pageButton, currentPage === 1 && styles.pageButtonDisabled]}
            onPress={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            <Ionicons name="chevron-back" size={20} color={currentPage === 1 ? '#ccc' : '#000'} />
            <Text style={[styles.pageButtonText, currentPage === 1 && styles.pageButtonTextDisabled]}>
              Sebelumnya
            </Text>
          </TouchableOpacity>

          <View style={styles.pageNumbers}>
            {[...Array(Math.min(totalPages, 5))].map((_, index) => (
              <TouchableOpacity
                key={index + 1}
                style={[
                  styles.pageNumber,
                  currentPage === index + 1 && styles.pageNumberActive,
                ]}
                onPress={() => setCurrentPage(index + 1)}
              >
                <Text
                  style={[
                    styles.pageNumberText,
                    currentPage === index + 1 && styles.pageNumberTextActive,
                  ]}
                >
                  {index + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.pageButton, currentPage === totalPages && styles.pageButtonDisabled]}
            onPress={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            <Text style={[styles.pageButtonText, currentPage === totalPages && styles.pageButtonTextDisabled]}>
              Selanjutnya
            </Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={currentPage === totalPages ? '#ccc' : '#000'}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={showFilter}
        animationType="slide"
        transparent
        onRequestClose={() => setShowFilter(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter</Text>
              <TouchableOpacity onPress={() => setShowFilter(false)}>
                <Ionicons name="close" size={24} color="#999" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Categories */}
              <View style={styles.filterSection}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={styles.filterItem}
                    onPress={() => toggleCategory(category)}
                  >
                    <Text style={styles.filterItemText}>{category}</Text>
                    <Ionicons name="chevron-forward" size={20} color="#999" />
                  </TouchableOpacity>
                ))}
              </View>

              {/* Price */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Harga</Text>
                <View style={styles.priceRange}>
                  <Text style={styles.priceLabel}>Rp{priceRange[0].toLocaleString('id-ID')}</Text>
                  <Text style={styles.priceLabel}>Rp{priceRange[1].toLocaleString('id-ID')}</Text>
                </View>
                <View style={styles.priceSliderContainer}>
                  <View style={[styles.priceSlider, { width: `${((priceRange[1] - 50000) / 300000) * 100}%` }]} />
                </View>
              </View>

              {/* Colors */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Warna</Text>
                <View style={styles.colorGrid}>
                  {colors.map((color) => (
                    <TouchableOpacity
                      key={color.name}
                      style={[
                        styles.colorOption,
                        { backgroundColor: color.hex },
                        selectedColors.includes(color.name) && styles.colorOptionSelected,
                      ]}
                      onPress={() => toggleColor(color.name)}
                    >
                      {selectedColors.includes(color.name) && (
                        <Ionicons name="checkmark" size={16} color={color.hex === '#FFFFFF' ? '#000' : '#fff'} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Sizes */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Ukuran</Text>
                <View style={styles.sizeGrid}>
                  {sizes.map((size) => (
                    <TouchableOpacity
                      key={size}
                      style={[
                        styles.sizeOption,
                        selectedSizes.includes(size) && styles.sizeOptionSelected,
                      ]}
                      onPress={() => toggleSize(size)}
                    >
                      <Text
                        style={[
                          styles.sizeOptionText,
                          selectedSizes.includes(size) && styles.sizeOptionTextSelected,
                        ]}
                      >
                        {size}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Dress Style */}
              <View style={styles.filterSection}>
                <Text style={styles.filterTitle}>Gaya Kaos</Text>
                {dressStyles.map((style) => (
                  <TouchableOpacity
                    key={style}
                    style={styles.filterItem}
                    onPress={() => toggleStyle(style)}
                  >
                    <Text style={styles.filterItemText}>{style}</Text>
                    <Ionicons name="chevron-forward" size={20} color="#999" />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <Button
              title="Terapkan Filter"
              onPress={applyFilters}
              style={styles.applyButton}
            />
          </View>
        </View>
      </Modal>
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
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#999',
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  filterButton: {
    position: 'absolute',
    right: 20,
    top: 20,
    padding: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
  },
  productsContainer: {
    paddingHorizontal: 20,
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
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  pageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 8,
  },
  pageButtonDisabled: {
    opacity: 0.5,
  },
  pageButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pageButtonTextDisabled: {
    color: '#ccc',
  },
  pageNumbers: {
    flexDirection: 'row',
    gap: 8,
  },
  pageNumber: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  pageNumberActive: {
    backgroundColor: '#f5f5f5',
  },
  pageNumberText: {
    fontSize: 14,
    color: '#999',
  },
  pageNumberTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  filterSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  filterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  filterItemText: {
    fontSize: 16,
    color: '#666',
  },
  priceRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  priceSliderContainer: {
    height: 4,
    backgroundColor: '#e5e5e5',
    borderRadius: 2,
    marginTop: 12,
  },
  priceSlider: {
    height: '100%',
    backgroundColor: '#000',
    borderRadius: 2,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
  sizeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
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
  applyButton: {
    marginHorizontal: 20,
    marginTop: 16,
  },
});