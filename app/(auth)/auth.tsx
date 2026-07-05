import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { apiRequest } from "../../services/api";

export default function AuthScreen() {
  const [loadingDeriv, setLoadingDeriv] = useState(false);

  async function createDerivAccount() {
    try {
      setLoadingDeriv(true);

      const data = await apiRequest("/affiliate/deriv");

      if (!data?.success || !data?.url) {
        Alert.alert(
          "Connection Error",
          data?.message || "Unable to open Deriv registration."
        );
        return;
      }

      const supported = await Linking.canOpenURL(data.url);

      if (!supported) {
        Alert.alert(
          "Connection Error",
          "Unable to open Deriv registration."
        );
        return;
      }

      await Linking.openURL(data.url);
    } catch (err: any) {
      Alert.alert(
        "Connection Error",
        err.message || "Unable to open Deriv registration."
      );
    } finally {
      setLoadingDeriv(false);
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.logo} />

      <Text style={styles.title}>Welcome to D-PESA FX</Text>

      <Text style={styles.subtitle}>
        Deposit, Withdraw, Trade and manage your Deriv account securely from one
        application.
      </Text>

      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => router.push("/(auth)/signup")}
      >
        <Text style={styles.buttonText}>CREATE D-PESA FX ACCOUNT</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/(auth)/login")}
      >
        <Text style={styles.buttonText}>LOGIN TO D-PESA FX</Text>
      </TouchableOpacity>

      <Text style={styles.derivTitle}>Don't have a Deriv account?</Text>

      <Text style={styles.derivDescription}>
        To use D-PESA FX you need a Deriv account.
        {"\n\n"}
        Tap the button below to create a Deriv account and link it to D-PESA FX
        to securely connect your account.
      </Text>

      <TouchableOpacity
        style={[styles.derivButton, loadingDeriv && styles.buttonDisabled]}
        onPress={createDerivAccount}
        disabled={loadingDeriv}
      >
        {loadingDeriv ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.derivButtonText}>CREATE DERIV ACCOUNT</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  logo: {
    width: 300,
    height: 300,
    resizeMode: "contain",
    marginBottom: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 35,
    lineHeight: 24,
  },

  signupButton: {
    width: "100%",
    backgroundColor: "#1565C0",
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  loginButton: {
    width: "100%",
    backgroundColor: "#2E7D32",
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 35,
    elevation: 3,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  derivTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E31C3D",
    marginBottom: 10,
  },

  derivDescription: {
    textAlign: "center",
    color: "#555",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 20,
  },

  derivButton: {
    width: "100%",
    backgroundColor: "#E31C3D",
    paddingVertical: 18,
    borderRadius: 12,
    elevation: 3,
  },

  derivButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});