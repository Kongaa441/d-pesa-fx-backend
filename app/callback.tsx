import { useEffect } from "react";
import { ActivityIndicator, Alert, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { saveToken } from "../utils/storage";

function pick(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

export default function Callback() {
  const params = useLocalSearchParams();

  useEffect(() => {
    const run = async () => {
      const error = pick(params.error) || pick(params.error_description);

      if (error) {
        Alert.alert("Deriv Login Failed", error);
        router.replace("/(auth)/login");
        return;
      }

      const token = pick(params.token);
      const signupSessionId = pick(params.signupSessionId);

      const fullName = pick(params.fullName) || pick(params.fullname);
      const nickname =
        pick(params.nickname) || fullName.split(/\s+/)[0] || "";
      const email = pick(params.email);
      const loginId = pick(params.loginId) || pick(params.loginid);
      const currency = pick(params.currency) || "USD";
      const balance = pick(params.balance) || "0";
      const country = pick(params.country);

      if (token) {
        await saveToken(token);

        router.replace({
          pathname: "/(tabs)/dashboard",
          params: {
            token,
            fullName,
            nickname,
            email,
            loginId,
            currency,
            balance,
            country,
          },
        });
        return;
      }

      if (signupSessionId) {
        router.replace({
          pathname: "/(auth)/complete-signup",
          params: {
            signupSessionId,
            fullName,
            nickname,
            email,
            loginId,
            currency,
            balance,
            country,
          },
        });
        return;
      }

      router.replace("/(auth)/login");
    };

    void run();
  }, [params]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#1565C0" />
      <Text style={{ marginTop: 16 }}>Connecting to Deriv...</Text>
    </View>
  );
}