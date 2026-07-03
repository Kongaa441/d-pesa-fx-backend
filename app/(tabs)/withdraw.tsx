import React, { useState } from "react";
import {
  View,
 Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Withdraw() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [agent, setAgent] = useState("");

  const handleWithdraw = () => {
    if (!amount) {
      Alert.alert("Error", "Please enter an amount.");
      return;
    }

    if (!agent) {
      Alert.alert("Error", "Please select a payment agent.");
      return;
    }

    Alert.alert(
      "Withdrawal Request",
      `Amount: ${amount} ${currency}\nAgent: ${agent}`
    );

    // NEXT:
    // POST /api/payment-agent/withdraw
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Withdraw Funds</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Available Balance</Text>
        <Text style={styles.balance}>$0.00</Text>
      </View>

      <Text style={styles.field}>Amount</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.field}>Currency</Text>

      <View style={styles.picker}>
        <Picker
          selectedValue={currency}
          onValueChange={(itemValue) => setCurrency(itemValue)}
        >
          <Picker.Item label="USD" value="USD" />
          <Picker.Item label="KES" value="KES" />
          <Picker.Item label="EUR" value="EUR" />
        </Picker>
      </View>

      <Text style={styles.field}>Payment Agent</Text>

      <View style={styles.picker}>
        <Picker
          selectedValue={agent}
          onValueChange={(itemValue) => setAgent(itemValue)}
        >
          <Picker.Item label="Select Agent" value="" />
          <Picker.Item label="M-PESA Agent" value="mpesa" />
          <Picker.Item label="Bank Transfer" value="bank" />
          <Picker.Item label="Mobile Money" value="mobile" />
        </Picker>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleWithdraw}
      >
        <Text style={styles.buttonText}>Withdraw Now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f9",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#1565C0",
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
  },

  label: {
    color: "#ffffff",
    fontSize: 16,
  },

  balance: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 8,
  },

  field: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  picker: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#1565C0",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});





