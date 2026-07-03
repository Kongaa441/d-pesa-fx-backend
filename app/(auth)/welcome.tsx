import { router } from "expo-router";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={require("../../assets/welcome-image.png")}
        style={styles.image}
      />

      <Text style={styles.title}>
        Welcome to D-PESA FX
      </Text>

      <Text style={styles.description}>
        Deposit, Withdraw, Trade and Manage your Deriv account instantly from one secure application.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(auth)/auth")}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#fff",
    justifyContent:"center",
    alignItems:"center",
    padding:25
  },

  image:{
    width:300,
    height:300,
    resizeMode:"contain",
    marginBottom:30
  },

  title:{
    fontSize:30,
    fontWeight:"bold",
    color:"#1565C0",
    marginBottom:15,
    textAlign:"center"
  },

  description:{
    fontSize:17,
    color:"#666",
    textAlign:"center",
    marginBottom:40,
    lineHeight:25
  },

  button:{
    width:"100%",
    backgroundColor:"#1565C0",
    padding:18,
    borderRadius:12
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:18
  }

});





