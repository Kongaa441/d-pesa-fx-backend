import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Deposit() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [paymentAgent, setPaymentAgent] = useState("");

  const deposit = () => {
    if (!amount) {
      Alert.alert("Error", "Enter deposit amount");
      return;
    }

    Alert.alert(
      "Deposit Request",
      `Amount: ${amount} ${currency}\nAgent: ${paymentAgent}`
    );

    // NEXT STEP:
    // POST https://your-backend.com/api/deposit
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Deposit Funds</Text>

      <View style={styles.card}>

        <Text style={styles.label}>Available Balance</Text>

        <Text style={styles.balance}>
          $0.00
        </Text>

      </View>

      <Text style={styles.label}>Amount</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Currency</Text>

      <View style={styles.pickerBox}>
        <Picker
          selectedValue={currency}
          onValueChange={(value) => setCurrency(value)}
        >
          <Picker.Item label="USD" value="USD" />
          <Picker.Item label="KES" value="KES" />
          <Picker.Item label="EUR" value="EUR" />
        </Picker>
      </View>

      <Text style={styles.label}>Payment Agent</Text>

      <View style={styles.pickerBox}>
        <Picker
          selectedValue={paymentAgent}
          onValueChange={(value) => setPaymentAgent(value)}
        >
          <Picker.Item label="Select Agent" value="" />
          <Picker.Item label="M-PESA Agent" value="mpesa" />
          <Picker.Item label="Bank Transfer" value="bank" />
          <Picker.Item label="Mobile Money" value="mobile" />
        </Picker>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={deposit}
      >
        <Text style={styles.buttonText}>
          Continue Deposit
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#1565C0",
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },

  balance: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  pickerBox: {
    backgroundColor: "#fff",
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
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});





