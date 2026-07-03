import { Stack } from "expo-router";

export default function AdminLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="users" />
      <Stack.Screen name="deposits" />
      <Stack.Screen name="withdrawals" />
      <Stack.Screen name="payment-agents" />
      <Stack.Screen name="appeals" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}





