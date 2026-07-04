import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from "react-native";
import { router } from "expo-router";

export default function AuthScreen() {
  async function createDerivAccount() {
    try {
      await Linking.openURL("https://api.d-pesafx.online/api/affiliate/deriv");
    } catch (err) {
      Alert.alert("Connection Error", "Unable to open Deriv registration.");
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

      {/* CREATE ACCOUNT */}

      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => router.push("/(auth)/signup")}
      >
        <Text style={styles.buttonText}>CREATE D-PESA FX ACCOUNT</Text>
      </TouchableOpacity>

      {/* LOGIN */}

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/(auth)/login")}
      >
        <Text style={styles.buttonText}>LOGIN TO D-PESA FX</Text>
      </TouchableOpacity>

      {/* INFORMATION */}

      <Text style={styles.derivTitle}>Don't have a Deriv account?</Text>

      <Text style={styles.derivDescription}>
        To use D-PESA FX you need a Deriv account.
        {"\n\n"}
        Tap the button below to create your Deriv account.
        {"\n\n"}
        Once your account has been created, return here and tap
        {"\n"}
        CREATE D-PESA FX ACCOUNT
        {"\n"}
        to securely connect your account.
      </Text>

      {/* CREATE DERIV */}

      <TouchableOpacity style={styles.derivButton} onPress={createDerivAccount}>
        <Text style={styles.derivButtonText}>CREATE DERIV ACCOUNT</Text>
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
