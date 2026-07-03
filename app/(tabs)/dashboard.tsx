import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome 👋</Text>
        <Text style={styles.name}>D-PESA FX</Text>
      </View>

      {/* Account Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Deriv Account</Text>

        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balance}>$0.00</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>CR Number</Text>
          <Text style={styles.infoValue}>Not Connected</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Currency</Text>
          <Text style={styles.infoValue}>USD</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.section}>Quick Actions</Text>

      <View style={styles.grid}>

        <TouchableOpacity style={styles.actionCard}>
          <MaterialIcons
            name="account-balance-wallet"
            size={40}
            color="#1565C0"
          />
          <Text style={styles.actionText}>Deposit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <MaterialIcons
            name="payments"
            size={40}
            color="#1565C0"
          />
          <Text style={styles.actionText}>Withdraw</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons
            name="stats-chart"
            size={40}
            color="#1565C0"
          />
          <Text style={styles.actionText}>MT5</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Ionicons
            name="notifications"
            size={40}
            color="#1565C0"
          />
          <Text style={styles.actionText}>Alerts</Text>
        </TouchableOpacity>

      </View>

      {/* Recent Transactions */}
      <Text style={styles.section}>Recent Transactions</Text>

      <View style={styles.transaction}>
        <Text>No transactions available.</Text>
      </View>

      {/* Connected Status */}
      <TouchableOpacity style={styles.connectButton}>
        <Text style={styles.connectText}>
          Connect Deriv Account
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    backgroundColor: "#1565C0",
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  greeting: {
    color: "#fff",
    fontSize: 18,
  },

  name: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 15,
    padding: 20,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  balanceLabel: {
    color: "#777",
  },

  balance: {
    fontSize: 34,
    color: "#1565C0",
    fontWeight: "bold",
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },

  infoLabel: {
    color: "#666",
  },

  infoValue: {
    fontWeight: "bold",
  },

  section: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
  },

  actionCard: {
    backgroundColor: "#fff",
    width: "42%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    elevation: 3,
  },

  actionText: {
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 16,
  },

  transaction: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },

  connectButton: {
    backgroundColor: "#1565C0",
    marginHorizontal: 20,
    marginBottom: 40,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  connectText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});





