import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ServiceItem {
  id: string;
  name: string;
  icon: keyof typeof Feather.glyphMap;
  availableCount: number;
}

const services: ServiceItem[] = [
  { id: "1", name: "Plumber", icon: "droplet", availableCount: 8 },
  { id: "2", name: "Electrician", icon: "zap", availableCount: 5 },
  { id: "3", name: "Carpenter", icon: "tool", availableCount: 12 },
  { id: "4", name: "Mechanic", icon: "settings", availableCount: 4 },
  { id: "5", name: "Painter", icon: "feather", availableCount: 7 },
];

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  // Filters services array based on user search typing
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: ServiceItem }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/service/[id]",
          params: { id: item.id, name: item.name },
        })
      }
    >
      <View style={styles.cardLeft}>
        <View style={styles.iconBadge}>
          <Feather name={item.icon} size={20} color="#0EA5E9" />
        </View>
        <View>
          <Text style={styles.serviceName}>{item.name}</Text>
          <Text style={styles.subText}>{item.availableCount} Professionals nearby</Text>
        </View>
      </View>
      <Feather name="chevron-right" size={16} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header Section */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.header}>👋 Find a Fundi</Text>
        </View>
        
        {/* Clickable User Avatar */}
        <TouchableOpacity 
          activeOpacity={0.8}
          style={styles.avatarButton}
          onPress={() => router.push("/(tabs)/userProfile")}
        >
          <Text style={styles.avatarLabelText}>AO</Text>
          <View style={styles.onlineIndicator} />
        </TouchableOpacity>
      </View>

      {/* FIXED: Changed from <div> to native <View> container layout */}
      <View style={styles.searchWrapper}>
        <Feather name="search" size={18} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          placeholder="What service do you need today?..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.search}
          placeholderTextColor="#9CA3AF"
          clearButtonMode="while-editing"
        />
      </View>

      <FlatList
        data={filteredServices}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="alert-circle" size={40} color="#9CA3AF" />
            <Text style={styles.emptyText}>No matching services found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  header: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginTop: 2,
    letterSpacing: -0.5,
  },
  avatarButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#E0F2FE",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderWidth: 1,
    borderColor: "#BAE6FD",
  },
  avatarLabelText: {
    color: "#0369A1",
    fontWeight: "700",
    fontSize: 14,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  search: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#111827",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#F0F9FF",
    justifyContent: "center",
    alignItems: "center",
  },
  serviceName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.2,
  },
  subText: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 3,
    fontWeight: "500",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    gap: 12,
  },
  emptyText: {
    color: "#9CA3AF",
    fontSize: 15,
    fontWeight: "500",
  },
});
