import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function MT5Screen() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>MetaTrader 5</Text>

      <View style={styles.card}>

        <MaterialCommunityIcons
          name="chart-line"
          size={60}
          color="#1565C0"
        />

        <Text style={styles.account}>
          No MT5 Account Connected
        </Text>

        <Text style={styles.subtitle}>
          Connect your Deriv MT5 account to start trading Forex,
          Commodities and Synthetic Indices.
        </Text>

      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Account Number</Text>
        <Text style={styles.value}>------</Text>

        <Text style={styles.label}>Server</Text>
        <Text style={styles.value}>------</Text>

        <Text style={styles.label}>Balance</Text>
        <Text style={styles.value}>$0.00</Text>

        <Text style={styles.label}>Leverage</Text>
        <Text style={styles.value}>------</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Connect MT5 Account
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonOutline}>
        <Text style={styles.outlineText}>
          Open MT5 Terminal
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    alignItems: "center",
    padding: 30,
    elevation: 3,
  },

  account: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 15,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginTop: 10,
    lineHeight: 22,
  },

  infoCard: {
    backgroundColor: "#fff",
    marginTop: 25,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },

  label: {
    color: "#777",
    marginTop: 12,
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },

  button: {
    backgroundColor: "#1565C0",
    padding: 18,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  buttonOutline: {
    borderWidth: 2,
    borderColor: "#1565C0",
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
  },

  outlineText: {
    color: "#1565C0",
    fontWeight: "bold",
    fontSize: 18,
  },
});






