import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppColors, AppSizes } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  if (!isAuthenticated || !user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={AppColors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <View style={styles.notLoggedIn}>
          <Ionicons name="person-circle-outline" size={100} color={AppColors.textLight} />
          <Text style={styles.notLoggedInTitle}>Belum Login</Text>
          <Text style={styles.notLoggedInText}>Silakan login untuk melihat profil Anda</Text>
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

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Apakah Anda yakin ingin keluar?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            Alert.alert('Berhasil', 'Logout berhasil!');
            router.replace('/(tabs)');
          },
        },
      ]
    );
  };

  const handleSaveProfile = async () => {
    try {
      await updateProfile({
        name: editName,
        phone: editPhone,
      });
      setEditModalVisible(false);
      Alert.alert('Berhasil', 'Profil berhasil diperbarui!');
    } catch (error) {
      Alert.alert('Gagal', 'Gagal memperbarui profil');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppColors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity onPress={() => {
          setEditName(user.name);
          setEditPhone(user.phone || '');
          setEditModalVisible(true);
        }} style={styles.editButton}>
          <Ionicons name="create-outline" size={24} color={AppColors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          {user.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informasi Akun</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={20} color={AppColors.textLight} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Nama Lengkap</Text>
              <Text style={styles.infoValue}>{user.name}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={AppColors.textLight} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{user.email}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={AppColors.textLight} />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Nomor Telepon</Text>
              <Text style={styles.infoValue}>{user.phone || 'Belum diisi'}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>
        <View style={styles.menuCard}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Info', 'Fitur Pesanan Saya akan segera hadir!')}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="receipt-outline" size={24} color={AppColors.text} />
            </View>
            <Text style={styles.menuText}>Pesanan Saya</Text>
            <Ionicons name="chevron-forward" size={24} color={AppColors.textLight} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Info', 'Fitur Alamat Pengiriman akan segera hadir!')}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="location-outline" size={24} color={AppColors.text} />
            </View>
            <Text style={styles.menuText}>Alamat Pengiriman</Text>
            <Ionicons name="chevron-forward" size={24} color={AppColors.textLight} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Info', 'Fitur Metode Pembayaran akan segera hadir!')}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="card-outline" size={24} color={AppColors.text} />
            </View>
            <Text style={styles.menuText}>Metode Pembayaran</Text>
            <Ionicons name="chevron-forward" size={24} color={AppColors.textLight} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Info', 'Fitur Pengaturan akan segera hadir!')}
          >
            <View style={styles.menuIcon}>
              <Ionicons name="settings-outline" size={24} color={AppColors.text} />
            </View>
            <Text style={styles.menuText}>Pengaturan</Text>
            <Ionicons name="chevron-forward" size={24} color={AppColors.textLight} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profil</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close" size={24} color={AppColors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Nama Lengkap</Text>
                <TextInput
                  style={styles.input}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Masukkan nama lengkap"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Nomor Telepon</Text>
                <TextInput
                  style={styles.input}
                  value={editPhone}
                  onChangeText={setEditPhone}
                  placeholder="Masukkan nomor telepon"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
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
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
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
  profileSection: {
    alignItems: 'center',
    padding: AppSizes.padding2XL,
  },
  avatarContainer: {
    marginBottom: AppSizes.paddingL,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: AppColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.text,
    marginBottom: AppSizes.paddingXS,
  },
  userEmail: {
    fontSize: 14,
    color: AppColors.textLight,
  },
  section: {
    padding: AppSizes.paddingL,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.text,
    marginBottom: AppSizes.paddingM,
  },
  infoCard: {
    backgroundColor: AppColors.backgroundLight,
    borderRadius: AppSizes.radiusL,
    padding: AppSizes.paddingL,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: AppSizes.paddingM,
  },
  infoContent: {
    flex: 1,
    marginLeft: AppSizes.paddingM,
  },
  infoLabel: {
    fontSize: 12,
    color: AppColors.textLight,
    marginBottom: AppSizes.paddingXS,
  },
  infoValue: {
    fontSize: 14,
    color: AppColors.text,
    fontWeight: '500',
  },
  menuCard: {
    backgroundColor: AppColors.backgroundLight,
    borderRadius: AppSizes.radiusL,
    paddingHorizontal: AppSizes.paddingL,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: AppSizes.paddingL,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppSizes.paddingM,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: AppColors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.border,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30',
    borderRadius: AppSizes.radiusM,
    padding: AppSizes.paddingL,
    gap: AppSizes.paddingS,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: AppSizes.radiusL,
    borderTopRightRadius: AppSizes.radiusL,
    paddingBottom: AppSizes.padding3XL,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: AppSizes.paddingL,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: AppColors.text,
  },
  modalBody: {
    padding: AppSizes.paddingL,
  },
  inputContainer: {
    marginBottom: AppSizes.paddingL,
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
    backgroundColor: AppColors.backgroundLight,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: AppSizes.paddingM,
    paddingHorizontal: AppSizes.paddingL,
  },
  cancelButton: {
    flex: 1,
    padding: AppSizes.paddingL,
    borderRadius: AppSizes.radiusM,
    borderWidth: 1,
    borderColor: AppColors.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.text,
  },
  saveButton: {
    flex: 1,
    padding: AppSizes.paddingL,
    borderRadius: AppSizes.radiusM,
    backgroundColor: AppColors.text,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
