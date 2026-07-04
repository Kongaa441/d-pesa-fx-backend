import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import * as Linking from "expo-linking";
import { router } from "expo-router";
import { apiRequest } from "../../services/api";

export default function Signup() {
  const [loading, setLoading] = useState(false);

  // ==========================
  // CONNECT TO DERIV
  // ==========================
  async function connectDeriv() {
    try {
      setLoading(true);

      console.log("Connecting to backend...");

      const data = await apiRequest("/deriv/connect");

      console.log("API Response:", data);

      if (!data.success) {
        Alert.alert(
          "Connection Failed",
          data.message || "Unable to connect."
        );
        return;
      }

      console.log("Opening URL:", data.oauthURL);

      const supported = await Linking.canOpenURL(data.oauthURL);

      if (!supported) {
        Alert.alert(
          "Error",
          "Cannot open Deriv login page."
        );
        return;
      }

      await Linking.openURL(data.oauthURL);

    } catch (err: any) {
      console.log("Connect Error:", err);

      Alert.alert(
        "Connection Error",
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        D-Pesa FX
      </Text>

      <Text style={styles.title}>
        Create Your Account
      </Text>

      <Text style={styles.subtitle}>
        To create your D-Pesa FX account,
        securely connect your Deriv account.
      </Text>

      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.buttonDisabled,
        ]}
        onPress={connectDeriv}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            Continue with Deriv
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          router.replace("/(auth)/login")
        }
      >
        <Text style={styles.link}>
          Already have a D-Pesa FX account?
          {" "}
          Login
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F5F7FA",
  },

  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1565C0",
    textAlign: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#222",
  },

  subtitle: {
    marginTop: 15,
    marginBottom: 40,
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
  },

  button: {
    backgroundColor: "#1565C0",
    padding: 18,
    borderRadius: 12,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  link: {
    marginTop: 30,
    textAlign: "center",
    color: "#1565C0",
    fontWeight: "bold",
    fontSize: 15,
  },

});