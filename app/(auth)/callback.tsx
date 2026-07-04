import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { API_BASE_URL } from "../../constants/config";

export default function Callback() {
  const params = useLocalSearchParams();

  useEffect(() => {
    handleCallback();
  }, []);

  async function handleCallback() {
    try {
      console.log("Callback received:", params);

      const query = new URLSearchParams(params as any).toString();

      const response = await fetch(
        `${API_BASE_URL}/deriv/callback?${query}`
      );

      const data = await response.json();

      console.log("Callback Response:", data);

      if (!data.success && !data.token) {
        Alert.alert("Login Failed", "Unable to complete login");
        router.replace("/(auth)/login");
        return;
      }

      // SUCCESS → go to app
      if (data.token) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)/complete-signup");
      }

    } catch (err: any) {
      console.log("Callback Error:", err);

      Alert.alert("Error", err.message || "Callback failed");
      router.replace("/(auth)/login");
    }
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1565C0" />
      <Text style={styles.text}>Finishing login...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    marginTop: 15,
    fontSize: 16,
    color: "#666",
  },
});