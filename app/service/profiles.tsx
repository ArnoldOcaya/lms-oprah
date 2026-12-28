import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { FlatList, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface FundiItem {
  id: string;
  name: string;
  rating: number;
  experience: string;
}

const fundis: FundiItem[] = [
  { id: "1", name: "John Kamau", rating: 4.5, experience: "5 years" },
  { id: "2", name: "David Ouma", rating: 3.0, experience: "3 years" },
  { id: "3", name: "Brian Ssemanda", rating: 2.0, experience: "7 years" },
  {id: "4", name: "JB Okengo", rating: 5.0, experience: "5 years"},
];

export default function Profiles() {
  const router = useRouter();
  const { id: serviceId } = useLocalSearchParams(); 
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const StarRating = ({ rating }: { rating: number }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<FontAwesome key={i} name="star" size={14} color="#F59E0B" />);
      } else if (rating >= i - 0.5) {
        stars.push(<FontAwesome key={i} name="star-half-full" size={14} color="#F59E0B" />);
      } else {
        stars.push(<FontAwesome key={i} name="star-o" size={14} color="#D1D5DB" />);
      }
    }
    return <View style={styles.starRow}>{stars}</View>;
  };

  const toggleExpand = (id: string) => {
    if (Platform.OS === 'android') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    } else {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    }
    setExpandedId(expandedId === id ? null : id);
  };

  const renderItem = ({ item }: { item: FundiItem }) => {
    const isExpanded = expandedId === item.id;

    return (
      <View style={[styles.card, isExpanded && styles.cardExpanded]}>
        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={() => toggleExpand(item.id)}
          style={styles.cardHeader}
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>
              {item.name.split(" ").map(n => n[0]).join("")}
            </Text>
          </View>
          
          <View style={styles.headerTextContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={styles.ratingContainer}>
              <StarRating rating={item.rating} />
              <Text style={styles.subText}>• {item.experience} Exp</Text>
            </View>
          </View>
          
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={18} 
            color="#9CA3AF" 
          />
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.expandedContent}>
            <Text style={styles.desc}>
              Fully licensed technician specializing in advanced component repair and premium client satisfaction delivery guarantees.
            </Text>

            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.button, styles.chatButton]}
                onPress={() =>
                  router.push({
                    pathname: "/service/chat",
                    params: { name: item.name },
                  })
                }
              >
                <Ionicons name="chatbubble-ellipses-outline" size={16} color="#1F2937" style={{ marginRight: 6 }} />
                <Text style={styles.chatButtonText}>Chat</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.hireButton]}
                onPress={() =>
                  router.push({
                    pathname: "/service/booking",
                    params: { name: item.name },
                  })
                }
              >
                <Text style={styles.hireButtonText}>Hire Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Available Professionals" }} />
      <FlatList
        data={fundis}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  listContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  cardExpanded: {
    borderColor: "#4F46E5",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#EEF2F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarInitials: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4F46E5",
  },
  headerTextContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  starRow: {
    flexDirection: "row",
    gap: 1,
    marginRight: 6,
  },
  subText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  desc: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    marginTop: 12,
    marginBottom: 16,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  chatButton: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  chatButtonText: {
    color: "#1F2937",
    fontWeight: "600",
  },
  styleFix: {},
  hireButton: {
    backgroundColor: "#4F46E5",
  },
  hireButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
