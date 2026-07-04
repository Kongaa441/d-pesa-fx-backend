import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import { apiRequest } from "../../services/api";
import { saveToken } from "../../utils/storage";

export default function CompleteSignup() {
  const params = useLocalSearchParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    completeSignup();
  }, []);

  async function completeSignup() {
    try {
      console.log("Signup params:", params);

      const signupSessionId = params.signupSessionId;

      if (!signupSessionId) {
        Alert.alert("Error", "Missing signup session");
        router.replace("/(auth)/signup");
        return;
      }

      // CALL BACKEND TO FINALIZE SIGNUP
      const response = await apiRequest(
        "/auth/complete-signup",
        "POST",
        {
          signupSessionId,
        }
      );

      console.log("Signup Response:", response);

      if (!response.success) {
        Alert.alert("Signup Failed", response.message);
        router.replace("/(auth)/signup");
        return;
      }

      // SAVE TOKEN
      await saveToken(response.token);

      // GO TO APP
      router.replace("/(tabs)");

    } catch (err: any) {
      console.log("Complete Signup Error:", err);

      Alert.alert(
        "Error",
        err.message || "Signup failed"
      );

      router.replace("/(auth)/signup");

    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>

      <ActivityIndicator size="large" color="#1565C0" />

      <Text style={styles.text}>
        Completing your account...
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  text: {
    marginTop: 15,
    fontSize: 16,
    color: "#666",
  },

});