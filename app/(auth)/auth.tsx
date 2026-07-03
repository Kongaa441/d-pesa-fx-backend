import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function AuthScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome to D-PESA FX</Text>

      <Text style={styles.subtitle}>
        Your Secure Trading & Payment Platform
      </Text>

      {/* LOGIN */}

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/(auth)/login")}
      >
        <Text style={styles.buttonText}>
          Login to MKASH
        </Text>
      </TouchableOpacity>

      {/* SIGNUP */}

      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => router.push("/(auth)/signup")}
      >
        <Text style={styles.buttonText}>
          Create MKASH Account
        </Text>
      </TouchableOpacity>

      {/* DERIV */}

      <TouchableOpacity
        style={styles.derivButton}
        onPress={() => router.push("/(auth)/connect-deriv")}
      >
        <Text style={styles.derivText}>
          Sign Up / Connect Deriv
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
    marginBottom: 50,
    textAlign: "center",
  },

  loginButton: {
    backgroundColor: "#1565C0",
    width: "100%",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
  },

  signupButton: {
    backgroundColor: "#2E7D32",
    width: "100%",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
  },

  derivButton: {
    width: "100%",
    borderWidth: 2,
    borderColor: "#1565C0",
    padding: 18,
    borderRadius: 12,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  derivText: {
    color: "#1565C0",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});





