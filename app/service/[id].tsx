import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ServiceDetails() {
  const { id, name } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: "", headerTransparent: true }} />
      
      <View style={styles.mainContent}>
        <View style={styles.headerBadgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Active Node ID: {id}</Text>
          </View>
        </View>

        <Text style={styles.title}>{name} Services</Text>

        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark" size={24} color="#4F46E5" />
            <Text style={styles.infoHeading}>Premium Guarantee</Text>
          </View>
          
          <Text style={styles.desc}>
            Connect with skilled and fully vetted specialists operating right inside your local area boundary. Complete safety checks and insurance coverage provided for every single gig order.
          </Text>

          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={18} color="#10B981" />
              <Text style={styles.featureText}>Background checked professionals</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={18} color="#10B981" />
              <Text style={styles.featureText}>Flat-rate pricing assurance</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        activeOpacity={0.8}
        onPress={() =>
          router.push({
            pathname: "/service/profiles",
            params: { id },
          })
        }
      >
        <Text style={styles.buttonText}>View Available Fundis</Text>
        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 8 }} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 24,
    justifyContent: "space-between",
  },
  mainContent: {
    flex: 1,
    marginTop: 20,
  },
  headerBadgeRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  badge: {
    backgroundColor: "#EEF2F6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    color: "#4B5563",
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 24,
    letterSpacing: -0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  infoHeading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginLeft: 10,
  },
  desc: {
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 24,
  },
  featuresList: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 8,
  },
  button: {
    backgroundColor: "#4F46E5",
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#4F46E5",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});
