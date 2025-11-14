import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppColors, AppSizes } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

interface MenuDrawerProps {
  visible: boolean;
  onClose: () => void;
}

export default function MenuDrawer({ visible, onClose }: MenuDrawerProps) {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  const handleNavigation = (route: string) => {
    onClose();
    setTimeout(() => {
      router.push(route as any);
    }, 100);
  };

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
        <View style={styles.drawer}>
          <ScrollView style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={AppColors.text} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Menu</Text>
            </View>

            {/* User Section */}
            {isAuthenticated && user ? (
              <TouchableOpacity
                style={styles.userSection}
                onPress={() => handleNavigation('/profile')}
              >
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
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={AppColors.textLight} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.loginSection}
                onPress={() => handleNavigation('/login')}
              >
                <Ionicons name="person-circle-outline" size={50} color={AppColors.textLight} />
                <View style={styles.loginInfo}>
                  <Text style={styles.loginTitle}>Masuk ke Akun Anda</Text>
                  <Text style={styles.loginSubtitle}>Login untuk pengalaman lebih baik</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={AppColors.textLight} />
              </TouchableOpacity>
            )}

            {/* Menu Items */}
            <View style={styles.menuSection}>
              <MenuItem
                icon="home-outline"
                title="Beranda"
                onPress={() => handleNavigation('/(tabs)')}
              />
              <MenuItem
                icon="grid-outline"
                title="Semua Produk"
                onPress={() => handleNavigation('/products')}
              />
              <MenuItem
                icon="cart-outline"
                title="Keranjang"
                onPress={() => handleNavigation('/cart')}
              />
              {isAuthenticated && (
                <>
                  <MenuItem
                    icon="receipt-outline"
                    title="Pesanan Saya"
                    onPress={() => handleNavigation('/profile')}
                  />
                  <MenuItem
                    icon="heart-outline"
                    title="Wishlist"
                    onPress={() => handleNavigation('/profile')}
                  />
                </>
              )}
            </View>

            {/* Settings Section */}
            <View style={styles.menuSection}>
              <Text style={styles.sectionTitle}>Pengaturan</Text>
              <MenuItem
                icon="settings-outline"
                title="Pengaturan"
                onPress={() => handleNavigation('/profile')}
              />
              <MenuItem
                icon="help-circle-outline"
                title="Bantuan & FAQ"
                onPress={() => {}}
              />
              <MenuItem
                icon="information-circle-outline"
                title="Tentang Kami"
                onPress={() => {}}
              />
            </View>

            {/* Logout Button */}
            {isAuthenticated && (
              <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

interface MenuItemProps {
  icon: string;
  title: string;
  onPress: () => void;
}

function MenuItem({ icon, title, onPress }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemIcon}>
        <Ionicons name={icon as any} size={24} color={AppColors.text} />
      </View>
      <Text style={styles.menuItemText}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color={AppColors.textLight} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  drawer: {
    width: '80%',
    maxWidth: 320,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: AppSizes.paddingL,
    paddingTop: AppSizes.padding3XL * 2,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppSizes.paddingM,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: AppColors.text,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: AppSizes.paddingL,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  avatarContainer: {
    marginRight: AppSizes.paddingM,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: AppColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.text,
    marginBottom: AppSizes.paddingXS,
  },
  userEmail: {
    fontSize: 12,
    color: AppColors.textLight,
  },
  loginSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: AppSizes.paddingL,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  loginInfo: {
    flex: 1,
    marginLeft: AppSizes.paddingM,
  },
  loginTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.text,
    marginBottom: AppSizes.paddingXS,
  },
  loginSubtitle: {
    fontSize: 12,
    color: AppColors.textLight,
  },
  menuSection: {
    paddingVertical: AppSizes.paddingM,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: AppColors.textLight,
    textTransform: 'uppercase',
    paddingHorizontal: AppSizes.paddingL,
    paddingVertical: AppSizes.paddingS,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: AppSizes.paddingL,
    paddingVertical: AppSizes.paddingM,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppSizes.paddingM,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: AppColors.text,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: AppSizes.paddingL,
    padding: AppSizes.paddingL,
    borderRadius: AppSizes.radiusM,
    borderWidth: 1,
    borderColor: '#FF3B30',
    gap: AppSizes.paddingS,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
  },
});
