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
import { apiRequest } from "../../services/api";

export default function DerivConnect() {
  const [loading, setLoading] = useState(false);

  // =========================
  // CONNECT TO DERIV
  // =========================
  async function connectDeriv() {
    try {
      setLoading(true);

      console.log("Connecting to backend...");

      // CALL BACKEND
      const data = await apiRequest("/deriv/connect");

      console.log("API Response:", data);

      // CHECK RESPONSE
      if (!data.success) {
        Alert.alert("Connection Failed", data.message || "Failed to connect");
        return;
      }

      // OPEN DERIV LOGIN PAGE
     console.log("Opening URL:", data.oauthURL);

const supported = await Linking.canOpenURL(data.oauthURL);

console.log("Can open:", supported);

if (supported) {
  await Linking.openURL(data.oauthURL);
} else {
  Alert.alert("Cannot open browser", data.oauthURL);
}
    } catch (err: any) {
      console.log("Deriv Connect Error:", err);

      Alert.alert(
        "Connection Error",
        err.message || "Unable to connect to server"
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>D-PESA FX</Text>

      <Text style={styles.title}>
        Connect Your Deriv Account
      </Text>

      <Text style={styles.subtitle}>
        We will securely connect your Deriv account to D-PESA FX.
        {"\n\n"}
        After login, you will be redirected back automatically.
      </Text>

      {/* BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.buttonDisabled
        ]}
        onPress={connectDeriv}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            CONTINUE WITH DERIV
          </Text>
        )}
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#F5F7FA",
  },

  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#222",
  },

  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#1565C0",
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: "100%",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

});