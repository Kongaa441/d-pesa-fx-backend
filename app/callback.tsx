import { useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  View,
  ActivityIndicator,
  Text,
  Alert,
} from "react-native";

export default function Callback() {

  const router = useRouter();

  const {
    token,
    nickname,
    loginId,
    fullName,
    email,
    currency,
    country,
    error,
  } = useLocalSearchParams();

  useEffect(() => {

    if (error) {

      Alert.alert(
        "Deriv Login Failed",
        String(error)
      );

      router.replace("/login");

      return;

    }

    if (token) {

      console.log("JWT:", token);
      console.log("Nickname:", nickname);
      console.log("Login ID:", loginId);
      console.log("Full Name:", fullName);
      console.log("Email:", email);
      console.log("Currency:", currency);
      console.log("Country:", country);

      router.replace({
        pathname: "/complete-signup",
        params: {
          token,
          nickname,
          loginId,
          fullName,
          email,
          currency,
          country,
        },
      });

    }

  }, []);

  return (

    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <ActivityIndicator size="large" color="#1565C0" />

      <Text
        style={{
          marginTop: 20,
          fontSize: 18,
        }}
      >
        Connecting to Deriv...
      </Text>

    </View>

  );

}





