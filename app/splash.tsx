import { router } from "expo-router";
import { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/splash-icon.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>D-PESA FX</Text>

      <Text style={styles.subtitle}>
        Fast • Secure • Reliable
      </Text>

      <ActivityIndicator
        size="large"
        color="#1E88E5"
        style={{ marginTop: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logo: {
    width: 180,
    height: 180,
    resizeMode: "contain",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 25,
    color: "#1565C0",
  },

  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: "#666",
  },
});





