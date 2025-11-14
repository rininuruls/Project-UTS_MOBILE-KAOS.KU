import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartSubtotal,
    getDeliveryFee,
    getCartTotal,
  } = useCart();

  const handleQuantityChange = (itemId: string, delta: number) => {
    const item = cartItems.find((i) => i.id === itemId);
    if (item) {
      updateQuantity(itemId, item.quantity + delta);
    }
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
          <TouchableOpacity>
            <Ionicons name="person-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>Beranda</Text>
        <Ionicons name="chevron-forward" size={16} color="#999" />
        <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>Keranjang</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Keranjang Belanja Anda</Text>

          {cartItems.length === 0 ? (
            <View style={styles.emptyCart}>
              <Ionicons name="cart-outline" size={64} color="#ccc" />
              <Text style={styles.emptyCartText}>Keranjang Anda kosong</Text>
              <Button
                title="Lanjutkan Belanja"
                onPress={() => router.push('/products')}
                style={styles.continueButton}
              />
            </View>
          ) : (
            <>
              {/* Cart Items */}
              <View style={styles.cartItems}>
                {cartItems.map((item) => (
                  <View key={item.id} style={styles.cartItem}>
                    <Image
                      source={{ uri: item.product.image }}
                      style={styles.itemImage}
                      resizeMode="cover"
                    />
                    <View style={styles.itemDetails}>
                      <View style={styles.itemHeader}>
                        <Text style={styles.itemName} numberOfLines={2}>
                          {item.product.name}
                        </Text>
                        <TouchableOpacity
                          onPress={() => removeFromCart(item.id)}
                          style={styles.removeButton}
                        >
                          <Ionicons name="trash-outline" size={20} color="#FF3333" />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.itemSize}>Ukuran: {item.selectedSize}</Text>
                      <Text style={styles.itemColor}>Warna: {item.selectedColor.name}</Text>
                      <View style={styles.itemFooter}>
                        <Text style={styles.itemPrice}>Rp{item.product.price.toLocaleString('id-ID')}</Text>
                        <View style={styles.quantityControls}>
                          <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={() => handleQuantityChange(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            <Ionicons
                              name="remove"
                              size={16}
                              color={item.quantity <= 1 ? '#ccc' : '#000'}
                            />
                          </TouchableOpacity>
                          <Text style={styles.quantity}>{item.quantity}</Text>
                          <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={() => handleQuantityChange(item.id, 1)}
                          >
                            <Ionicons name="add" size={16} color="#000" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                ))}
              </View>

              {/* Order Summary */}
              <View style={styles.orderSummary}>
                <Text style={styles.summaryTitle}>Ringkasan Pesanan</Text>
                
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>Rp{getCartSubtotal().toLocaleString('id-ID')}</Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Biaya Pengiriman</Text>
                  <Text style={styles.summaryValue}>Rp{getDeliveryFee().toLocaleString('id-ID')}</Text>
                </View>

                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>Rp{getCartTotal().toLocaleString('id-ID')}</Text>
                </View>

                {/* Checkout Button */}
                <Button
                  title="Lanjut ke Pembayaran"
                  onPress={() => router.push('/checkout' as any)}
                  icon={<Ionicons name="arrow-forward" size={20} color="#fff" />}
                  style={styles.checkoutButton}
                />
              </View>
            </>
          )}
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
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#999',
  },
  breadcrumbActive: {
    color: '#000',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 24,
  },
  emptyCart: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyCartText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
    marginBottom: 24,
  },
  continueButton: {
    minWidth: 200,
  },
  cartItems: {
    gap: 20,
    marginBottom: 32,
  },
  cartItem: {
    flexDirection: 'row',
    gap: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  itemDetails: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    paddingRight: 8,
  },
  removeButton: {
    padding: 4,
  },
  itemSize: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  itemColor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: '700',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 62,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  quantity: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 16,
  },
  orderSummary: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    padding: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  discountLabel: {
    color: '#FF3333',
  },
  discountValue: {
    color: '#FF3333',
  },
  totalRow: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  promoSection: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  promoInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 62,
    paddingHorizontal: 16,
    height: 48,
  },
  promoInput: {
    flex: 1,
    fontSize: 14,
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: '#000',
    paddingHorizontal: 24,
    justifyContent: 'center',
    borderRadius: 62,
  },
  applyButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  promoError: {
    color: '#FF3333',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 12,
  },
  checkoutButton: {
    marginTop: 8,
  },
});