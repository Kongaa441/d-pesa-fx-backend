import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

function pick(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

export default function AuthCallback() {
  const params = useLocalSearchParams();

  useEffect(() => {
    const nextParams = Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, pick(value as any)])
    ) as Record<string, string>;

    router.replace({
      pathname: "/callback",
      params: nextParams,
    });
  }, [params]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#1565C0" />
      <Text style={{ marginTop: 16 }}>Redirecting...</Text>
    </View>
  );
}