import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

export default function AppealScreen() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const submitAppeal = () => {
    if (!subject || !message) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    Alert.alert(
      "Appeal Submitted",
      "Your appeal has been submitted successfully."
    );

    setSubject("");
    setMessage("");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Appeals & Support</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Subject</Text>

        <TextInput
          placeholder="e.g. Withdrawal Delay"
          value={subject}
          onChangeText={setSubject}
          style={styles.input}
        />

        <Text style={styles.label}>Message</Text>

        <TextInput
          placeholder="Describe your issue..."
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
          style={styles.messageInput}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={submitAppeal}
        >
          <Text style={styles.buttonText}>
            Submit Appeal
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.historyCard}>
        <Text style={styles.historyTitle}>Recent Appeals</Text>

        <View style={styles.item}>
          <Text style={styles.itemTitle}>
            Withdrawal Delay
          </Text>

          <Text style={styles.statusPending}>
            Pending
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.itemTitle}>
            Deposit Issue
          </Text>

          <Text style={styles.statusResolved}>
            Resolved
          </Text>
        </View>
      </View>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
  },

  messageInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    height: 150,
    backgroundColor: "#fff",
  },

  button: {
    marginTop: 25,
    backgroundColor: "#1565C0",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  historyCard: {
    backgroundColor: "#fff",
    marginTop: 25,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },

  historyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  itemTitle: {
    fontWeight: "600",
  },

  statusPending: {
    color: "#F39C12",
    fontWeight: "bold",
  },

  statusResolved: {
    color: "#2ECC71",
    fontWeight: "bold",
  },
});





