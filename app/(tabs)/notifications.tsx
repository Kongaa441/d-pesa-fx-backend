import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const notifications = [
  {
    id: "1",
    title: "Deposit Successful",
    message: "Your deposit of $100 has been credited.",
    icon: "checkmark-circle",
    color: "#2ECC71",
    time: "2 mins ago",
  },
  {
    id: "2",
    title: "Withdrawal Pending",
    message: "Your withdrawal request is being processed.",
    icon: "time",
    color: "#F39C12",
    time: "10 mins ago",
  },
  {
    id: "3",
    title: "Deriv Connected",
    message: "Your Deriv account has been connected successfully.",
    icon: "link",
    color: "#1565C0",
    time: "Today",
  },
  {
    id: "4",
    title: "Welcome to D-PESA FX",
    message: "Thank you for joining our platform.",
    icon: "heart",
    color: "#E91E63",
    time: "Today",
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Notifications
      </Text>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Ionicons
              name={item.icon as any}
              size={35}
              color={item.color}
            />

            <View style={styles.textContainer}>
              <Text style={styles.heading}>
                {item.title}
              </Text>

              <Text style={styles.message}>
                {item.message}
              </Text>

              <Text style={styles.time}>
                {item.time}
              </Text>
            </View>

          </View>
        )}
      />

    </View>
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
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  textContainer: {
    marginLeft: 15,
    flex: 1,
  },

  heading: {
    fontSize: 18,
    fontWeight: "bold",
  },

  message: {
    color: "#666",
    marginTop: 4,
  },

  time: {
    marginTop: 8,
    color: "#999",
    fontSize: 12,
  },
});





