import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function UserProfile() {
  const router = useRouter();

  const menuItems = [
    { icon: 'briefcase', label: 'My Bookings', sub: 'Track your current active fundis' },
    { icon: 'message-square', label: 'Inbox Messages', sub: 'View historical chat logs' },
    { icon: 'credit-card', label: 'Payment Options', sub: 'Manage cards and Mobile Money' },
    { icon: 'sliders', label: 'App Settings', sub: 'Preferences and dark mode options' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Profile Summary Hero */}
      <View style={styles.heroSection}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>AO</Text>
        </View>
        <Text style={styles.userName}>Arnold Oba</Text>
        <Text style={styles.userEmail}>oba@example.com</Text>
      </View>

      {/* Grid Status Metrics Cards */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Active Tasks</Text>
        </View>
      </View>

      {/* Menu Settings Links Options */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity key={idx} style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuItemLeft}>
              <View style={styles.iconWrapper}>
                <Feather name={item.icon as any} size={18} color="#4B5563" />
              </View>
              <View>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
                <Text style={styles.menuItemSub}>{item.sub}</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={16} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Core Operational Actions */}
      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => router.replace('/')}
      >
        <Feather name="log-out" size={16} color="#EF4444" style={{ marginRight: 8 }} />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  heroSection: { alignItems: 'center', paddingVertical: 32, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  avatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#E0F2FE', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '700', color: '#0369A1' },
  userName: { fontSize: 22, fontWeight: '800', color: '#111827' },
  userEmail: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  statsRow: { flexDirection: 'row', padding: 16, gap: 12 },
  statBox: { flex: 1, backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  statNumber: { fontSize: 20, fontWeight: '800', color: '#0EA5E9' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 2, fontWeight: '500' },
  menuContainer: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#E5E7EB', paddingVertical: 8, marginTop: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, paddingHorizontal: 20 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  iconWrapper: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
  menuItemLabel: { fontSize: 15, fontWeight: '600', color: '#111827' },
  menuItemSub: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 24, padding: 16, borderRadius: 14, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FEE2E2' },
  logoutText: { color: '#EF4444', fontWeight: '700', fontSize: 15 }
});
