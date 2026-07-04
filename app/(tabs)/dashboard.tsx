import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { ThemeContext } from "../../context/ThemeContext";

export default function Dashboard() {
  const { colors, isDark, toggleTheme } = useContext(ThemeContext);

  // TIME GREETING
  const hour = new Date().getHours();

  let greeting = "Good Night 🌙";
  if (hour < 12) greeting = "Good Morning ☀️";
  else if (hour < 18) greeting = "Good Afternoon 🌤️";
  else greeting = "Good Evening 🌙";

  const nickname = "User"; // later from backend

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>

      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.name}>{nickname}</Text>
      </View>

      {/* DARK MODE TOGGLE */}
      <TouchableOpacity
        onPress={toggleTheme}
        style={[styles.toggle, { backgroundColor: colors.card }]}
      >
        <Text style={{ color: colors.text }}>
          {isDark ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌙"}
        </Text>
      </TouchableOpacity>

      {/* ACCOUNT CARD */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Deriv Account
        </Text>

        <Text style={{ color: colors.subText }}>Available Balance</Text>
        <Text style={[styles.balance, { color: colors.primary }]}>
          $0.00
        </Text>

        <Text style={{ color: colors.subText }}>
          CR Number: Not Connected
        </Text>

        <Text style={{ color: colors.subText }}>
          Currency: USD
        </Text>
      </View>

      {/* ACTIONS */}
      <View style={styles.actions}>
        <Text style={[styles.section, { color: colors.text }]}>
          Quick Actions
        </Text>

        <View style={styles.grid}>
          <TouchableOpacity style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={{ color: colors.text }}>Deposit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={{ color: colors.text }}>Withdraw</Text>
          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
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
    fontSize: 28,
    fontWeight: "bold",
  },

  toggle: {
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  card: {
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  balance: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 10,
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
  },

  actions: {
    marginTop: 10,
  },

  grid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});