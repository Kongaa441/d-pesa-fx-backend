import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { apiRequest } from "../../services/api";

export default function CompleteSignup() {
  const { signupSessionId } = useLocalSearchParams();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleCompleteSignup() {
    if (!phone.trim()) {
      Alert.alert("Error", "Phone number is required.");
      return;
    }

    if (!password) {
      Alert.alert("Error", "Password is required.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Weak Password",
        "Password must be at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await apiRequest(
        "/auth/complete-signup",
        "POST",
        {
          signupSessionId,
          phone,
          password,
        }
      );

      // Later we will save JWT using Expo Secure Store

      Alert.alert(
        "Welcome",
        "Your D-Pesa FX account has been created."
      );

      router.replace("/(tabs)/dashboard");
    } catch (err: any) {
      Alert.alert(
        "Registration Failed",
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Complete Registration
      </Text>

      <Text style={styles.subtitle}>
        Your Deriv account has been connected successfully.
        {"\n\n"}
        Complete your D-Pesa FX account by entering your phone number and creating a password.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        style={styles.input}
        placeholder="Create Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.button}
        disabled={loading}
        onPress={handleCompleteSignup}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Finish Registration
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    padding: 25,
    justifyContent: "center",
    flexGrow: 1,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 15,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
  },

  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#1565C0",
    borderRadius: 10,
    padding: 18,
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});





