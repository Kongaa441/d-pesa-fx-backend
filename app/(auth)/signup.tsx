import React from "react";
import {
  View,
 Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

export default function Signup() {

  function connectDeriv() {
    router.push("/(auth)/deriv-connect");
  }

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>D-Pesa FX</Text>

      <Text style={styles.title}>
        Create Your Account
      </Text>

      <Text style={styles.subtitle}>
        To create a D-Pesa FX account,
        first connect your Deriv account.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={connectDeriv}
      >
        <Text style={styles.buttonText}>
          Continue with Deriv
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/(auth)/login")}
      >
        <Text style={styles.link}>
          Already have a D-Pesa FX account? Login
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:25,
    backgroundColor:"#F5F5F5"
  },

  logo:{
    fontSize:34,
    fontWeight:"bold",
    color:"#1565C0",
    textAlign:"center",
    marginBottom:30
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center"
  },

  subtitle:{
    textAlign:"center",
    marginTop:15,
    fontSize:16,
    color:"#666",
    marginBottom:40
  },

  button:{
    backgroundColor:"#1565C0",
    padding:18,
    borderRadius:12
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:18
  },

  link:{
    marginTop:30,
    textAlign:"center",
    color:"#1565C0",
    fontWeight:"bold"
  }

});





