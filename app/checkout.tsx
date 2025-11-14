import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppColors, AppSizes } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PaymentMethod } from '../types/auth';

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: '1',
    type: 'credit_card',
    name: 'Kartu Kredit',
    icon: 'card',
  },
  {
    id: '2',
    type: 'debit_card',
    name: 'Kartu Debit',
    icon: 'card-outline',
  },
  {
    id: '3',
    type: 'bank_transfer',
    name: 'Transfer Bank',
    icon: 'business',
  },
  {
    id: '4',
    type: 'e_wallet',
    name: 'E-Wallet (GoPay, OVO, Dana)',
    icon: 'wallet',
  },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const { cartItems, getCartSubtotal, getDeliveryFee, getCartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  
  const subtotal = getCartSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getCartTotal();
  
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Shipping address form
  const [street, setStreet] = useState(user?.address?.street || '');
  const [city, setCity] = useState(user?.address?.city || '');
  const [state, setState] = useState(user?.address?.state || '');
  const [zipCode, setZipCode] = useState(user?.address?.zipCode || '');
  const [country, setCountry] = useState(user?.address?.country || 'Indonesia');

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={AppColors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>

        <View style={styles.notLoggedIn}>
          <Ionicons name="lock-closed-outline" size={100} color={AppColors.textLight} />
          <Text style={styles.notLoggedInTitle}>Login Diperlukan</Text>
          <Text style={styles.notLoggedInText}>
            Silakan login terlebih dahulu untuk melanjutkan ke pembayaran
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/login' as any)}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={AppColors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>

        <View style={styles.emptyCart}>
          <Ionicons name="cart-outline" size={100} color={AppColors.textLight} />
          <Text style={styles.emptyCartTitle}>Keranjang Kosong</Text>
          <Text style={styles.emptyCartText}>
            Keranjang belanja Anda masih kosong. Yuk, belanja sekarang!
          </Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.push('/products' as any)}
          >
            <Text style={styles.shopButtonText}>Mulai Belanja</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleCheckout = async () => {
    if (!selectedPayment) {
      Alert.alert('Peringatan', 'Silakan pilih metode pembayaran');
      return;
    }

    if (!street || !city || !state || !zipCode) {
      Alert.alert('Peringatan', 'Silakan lengkapi alamat pengiriman');
      return;
    }

    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Pesanan Berhasil!',
        `Pesanan Anda sebesar Rp ${total.toLocaleString('id-ID')} akan segera diproses.\n\nMetode Pembayaran: ${selectedPayment.name}`,
        [
          {
            text: 'OK',
            onPress: () => {
              clearCart();
              router.replace('/(tabs)');
            },
          },
        ]
      );
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppColors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      {/* Shipping Address Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
        <View style={styles.addressCard}>
          <View style={styles.inputRow}>
            <Text style={styles.label}>Alamat Jalan</Text>
            <TextInput
              style={styles.input}
              value={street}
              onChangeText={setStreet}
              placeholder="Masukkan alamat lengkap"
              multiline
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.label}>Kota</Text>
            <TextInput
              style={styles.input}
              value={city}
              onChangeText={setCity}
              placeholder="Masukkan kota"
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.label}>Provinsi</Text>
            <TextInput
              style={styles.input}
              value={state}
              onChangeText={setState}
              placeholder="Masukkan provinsi"
            />
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.label}>Kode Pos</Text>
            <TextInput
              style={styles.input}
              value={zipCode}
              onChangeText={setZipCode}
              placeholder="Masukkan kode pos"
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>

      {/* Payment Method Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
        <View style={styles.paymentMethods}>
          {mockPaymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment?.id === method.id && styles.paymentMethodSelected,
              ]}
              onPress={() => setSelectedPayment(method)}
            >
              <View style={styles.paymentIcon}>
                <Ionicons
                  name={method.icon as any}
                  size={24}
                  color={selectedPayment?.id === method.id ? AppColors.primary : AppColors.textLight}
                />
              </View>
              <Text
                style={[
                  styles.paymentMethodText,
                  selectedPayment?.id === method.id && styles.paymentMethodTextSelected,
                ]}
              >
                {method.name}
              </Text>
              {selectedPayment?.id === method.id && (
                <Ionicons name="checkmark-circle" size={24} color={AppColors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Order Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>Rp {subtotal.toLocaleString('id-ID')}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Biaya Pengiriman</Text>
            <Text style={styles.summaryValue}>Rp {deliveryFee.toLocaleString('id-ID')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Rp {total.toLocaleString('id-ID')}</Text>
          </View>
        </View>
      </View>

      {/* Checkout Button */}
      <View style={styles.checkoutSection}>
        <TouchableOpacity
          style={[styles.checkoutButton, loading && styles.checkoutButtonDisabled]}
          onPress={handleCheckout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.checkoutButtonText}>
              Bayar Sekarang - Rp {total.toLocaleString('id-ID')}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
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
    padding: AppSizes.paddingL,
    paddingTop: AppSizes.padding3XL * 2,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppSizes.paddingL,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: AppColors.text,
  },
  notLoggedIn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: AppSizes.padding3XL,
  },
  notLoggedInTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.text,
    marginTop: AppSizes.paddingL,
  },
  notLoggedInText: {
    fontSize: 16,
    color: AppColors.textLight,
    textAlign: 'center',
    marginTop: AppSizes.paddingS,
    marginBottom: AppSizes.padding2XL,
  },
  loginButton: {
    backgroundColor: AppColors.text,
    paddingHorizontal: AppSizes.padding3XL,
    paddingVertical: AppSizes.paddingL,
    borderRadius: AppSizes.radiusM,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: AppSizes.padding3XL,
  },
  emptyCartTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.text,
    marginTop: AppSizes.paddingL,
  },
  emptyCartText: {
    fontSize: 16,
    color: AppColors.textLight,
    textAlign: 'center',
    marginTop: AppSizes.paddingS,
    marginBottom: AppSizes.padding2XL,
  },
  shopButton: {
    backgroundColor: AppColors.text,
    paddingHorizontal: AppSizes.padding3XL,
    paddingVertical: AppSizes.paddingL,
    borderRadius: AppSizes.radiusM,
  },
  shopButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    padding: AppSizes.paddingL,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: AppSizes.paddingM,
  },
  addressCard: {
    backgroundColor: AppColors.backgroundLight,
    borderRadius: AppSizes.radiusL,
    padding: AppSizes.paddingL,
  },
  inputRow: {
    marginBottom: AppSizes.paddingM,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.text,
    marginBottom: AppSizes.paddingS,
  },
  input: {
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: AppSizes.radiusM,
    padding: AppSizes.paddingM,
    fontSize: 15,
    color: AppColors.text,
    backgroundColor: '#fff',
  },
  paymentMethods: {
    gap: AppSizes.paddingM,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.backgroundLight,
    borderRadius: AppSizes.radiusL,
    padding: AppSizes.paddingL,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentMethodSelected: {
    borderColor: AppColors.primary,
    backgroundColor: '#f0f0f0',
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppSizes.paddingM,
  },
  paymentMethodText: {
    flex: 1,
    fontSize: 16,
    color: AppColors.text,
  },
  paymentMethodTextSelected: {
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: AppColors.backgroundLight,
    borderRadius: AppSizes.radiusL,
    padding: AppSizes.paddingL,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: AppSizes.paddingM,
  },
  summaryLabel: {
    fontSize: 14,
    color: AppColors.textLight,
  },
  summaryValue: {
    fontSize: 14,
    color: AppColors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.border,
    marginVertical: AppSizes.paddingM,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: AppColors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: AppColors.text,
  },
  checkoutSection: {
    padding: AppSizes.paddingL,
    paddingBottom: AppSizes.padding3XL,
  },
  checkoutButton: {
    backgroundColor: AppColors.text,
    borderRadius: AppSizes.radiusM,
    padding: AppSizes.paddingL,
    alignItems: 'center',
  },
  checkoutButtonDisabled: {
    opacity: 0.6,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
