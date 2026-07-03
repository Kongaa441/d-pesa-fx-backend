import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {

  const logout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?"
    );
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <Image
         source={require("../../assets/logo.png")}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          MKASH USER
        </Text>

        <Text style={styles.email}>
          user@email.com
        </Text>

      </View>

      <View style={styles.card}>

        <MenuItem
          icon="person-outline"
          title="Personal Information"
        />

        <MenuItem
          icon="wallet-outline"
          title="Wallet Balance"
        />

        <MenuItem
          icon="card-outline"
          title="Payment Methods"
        />

        <MenuItem
          icon="logo-usd"
          title="Deriv Account"
        />

        <MenuItem
          icon="shield-checkmark-outline"
          title="Security"
        />

        <MenuItem
          icon="notifications-outline"
          title="Notifications"
        />

        <MenuItem
          icon="help-circle-outline"
          title="Help Center"
        />

        <MenuItem
          icon="document-text-outline"
          title="Terms & Conditions"
        />

      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={logout}
      >
        <Ionicons
          name="log-out-outline"
          size={24}
          color="white"
        />

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>

      <Text style={styles.version}>
        D-PESA FX v1.0.0
      </Text>

    </ScrollView>
  );
}

function MenuItem({
  icon,
  title,
}:{
  icon:any;
  title:string;
}) {
  return (
    <TouchableOpacity style={styles.menuItem}>

      <Ionicons
        name={icon}
        size={24}
        color="#1565C0"
      />

      <Text style={styles.menuText}>
        {title}
      </Text>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#999"
      />

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F4F6F8"
  },

  header:{
    backgroundColor:"#1565C0",
    alignItems:"center",
    paddingVertical:40
  },

  avatar:{
    width:110,
    height:110,
    borderRadius:55,
    marginBottom:15
  },

  name:{
    color:"white",
    fontSize:24,
    fontWeight:"bold"
  },

  email:{
    color:"#ddd",
    marginTop:5
  },

  card:{
    backgroundColor:"white",
    margin:20,
    borderRadius:15,
    elevation:3
  },

  menuItem:{
    flexDirection:"row",
    alignItems:"center",
    padding:18,
    borderBottomWidth:1,
    borderColor:"#eee"
  },

  menuText:{
    flex:1,
    marginLeft:15,
    fontSize:17
  },

  logout:{
    backgroundColor:"#E53935",
    marginHorizontal:20,
    padding:18,
    borderRadius:12,
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center"
  },

  logoutText:{
    color:"white",
    fontWeight:"bold",
    marginLeft:10,
    fontSize:18
  },

  version:{
    textAlign:"center",
    marginVertical:25,
    color:"#777"
  }

});





