import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as Linking from "expo-linking";
import { API_BASE_URL } from "../../constants/config";

export default function DerivConnect() {
  const [loading, setLoading] = useState(false);

  const connectDeriv = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/deriv/connect`
      );

      const data = await response.json();

      if (!data.success) {
        Alert.alert("Error", data.message);
        return;
      }

      await Linking.openURL(data.oauthURL);

    } catch (err) {
      Alert.alert(
        "Connection Error",
        "Unable to connect to D-Pesa FX server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        D-Pesa FX
      </Text>

      <Text style={styles.title}>
        Connect Your Deriv Account
      </Text>

      <Text style={styles.subtitle}>
        Login with your existing Deriv account or create a new one.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={connectDeriv}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            CONTINUE WITH DERIV
          </Text>
        )}
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    padding:25,
    backgroundColor:"#F5F5F5"
  },

  logo:{
    fontSize:34,
    fontWeight:"bold",
    color:"#1565C0",
    marginBottom:40
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center"
  },

  subtitle:{
    textAlign:"center",
    fontSize:17,
    color:"#666",
    marginVertical:25,
    lineHeight:25
  },

  button:{
    backgroundColor:"#1565C0",
    width:"100%",
    padding:18,
    borderRadius:12
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontSize:18,
    fontWeight:"bold"
  }

});





