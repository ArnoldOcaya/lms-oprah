import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const { name, rating, experience } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "" }} />
      <Text style={styles.name}>{name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Rating</Text>
        <Text style={styles.value}>⭐ {rating}</Text>

        <Text style={styles.label}>Experience</Text>
        <Text style={styles.value}>{experience}</Text>

        <Text style={styles.desc}>
          Professional and verified fundi ready to handle your task efficiently.
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#2563EB", marginTop: 10 }]}
          onPress={() =>
            router.push({
              pathname: "/service/chat",
              params: { name },
            })
          }
        >
          <Text style={styles.buttonText}>Chat with Fundi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/service/booking",
              params: { name },
            })
          }
        >
          <Text style={styles.buttonText}>Hire Fundi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  label: {
    marginTop: 10,
    fontWeight: "600",
    color: "#6B7280",
  },
  value: {
    fontSize: 16,
    color: "#111827",
  },
  desc: {
    marginTop: 15,
    color: "#374151",
    lineHeight: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#F59E0B",
    padding: 15,
    borderRadius: 12,
  },
  buttonText: {
    textAlign: "center",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});