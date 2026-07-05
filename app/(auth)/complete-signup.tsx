import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { apiRequest } from "../../services/api";
import { saveToken } from "../../utils/storage";

type ParamValue = string | string[] | undefined;

function pick(value: ParamValue) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

function pickAny(...values: ParamValue[]) {
  for (const value of values) {
    const text = pick(value);
    if (text) return text;
  }
  return "";
}

function pickNickname(fullName: string, email: string) {
  const firstName = fullName.trim().split(/\s+/)[0];
  if (firstName) return firstName;
  if (email.includes("@")) return email.split("@")[0];
  return "";
}

export default function CompleteSignup() {
  const params = useLocalSearchParams();
  const [loading, setLoading] = useState(false);

  const [signupSessionId, setSignupSessionId] = useState("");
  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [loginId, setLoginId] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [balance, setBalance] = useState("0");
  const [country, setCountry] = useState("");

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    const nextFullName = pickAny(params.fullName, params.fullname);
    const nextEmail = pick(params.email);

    setSignupSessionId(pick(params.signupSessionId));
    setFullName(nextFullName);
    setEmail(nextEmail);
    setLoginId(pickAny(params.loginId, params.loginid));
    setCurrency(pick(params.currency) || "USD");
    setBalance(pick(params.balance) || "0");
    setCountry(pick(params.country));
    setNickname(pick(params.nickname) || pickNickname(nextFullName, nextEmail));
  }, [params]);

  async function handleCompleteSignup() {
    if (!signupSessionId) {
      Alert.alert("Error", "Missing signup session.");
      router.replace("/(auth)/signup");
      return;
    }

    if (!nickname.trim() || !phone.trim() || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await apiRequest("/auth/complete-signup", "POST", {
        signupSessionId,
        nickname: nickname.trim(),
        phone: phone.trim(),
        password,
        confirmPassword,
      });

      if (!response?.success) {
        Alert.alert(
          "Signup Failed",
          response?.message || "Unable to complete signup."
        );
        return;
      }

      if (response.token) {
        await saveToken(response.token);
      }

      const user = response.user || {};
      const nextFullName = user.fullName || user.fullname || fullName;
      const nextNickname = user.nickname || nickname.trim();
      const nextEmail = user.email || email;
      const nextLoginId = user.loginId || user.loginid || loginId;
      const nextCurrency = user.currency || currency;
      const nextBalance = String(user.balance ?? balance ?? "0");
      const nextCountry = user.country || country;

      router.replace({
        pathname: "/(tabs)/dashboard",
        params: {
          fullName: nextFullName,
          nickname: nextNickname,
          email: nextEmail,
          loginId: nextLoginId,
          currency: nextCurrency,
          balance: nextBalance,
          country: nextCountry,
        },
      });
    } catch (err: any) {
      Alert.alert("Error", err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Complete Profile</Text>
            <Text style={styles.subtitle}>
              Finish your D-Pesa FX account details to continue.
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <SummaryRow label="Full Name" value={fullName || "From Deriv"} />
            <SummaryRow label="Nickname" value={nickname || "From Deriv"} />
            <SummaryRow label="Email" value={email || "From Deriv"} />
            <SummaryRow label="CR Number" value={loginId || "From Deriv"} />
            <SummaryRow label="Currency" value={currency || "USD"} />
            <SummaryRow
              label="Balance"
              value={`${currency ? `${currency} ` : ""}${balance || "0.00"}`}
            />
          </View>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Account Details</Text>

            <Field
              label="Nickname"
              value={nickname}
              onChangeText={setNickname}
              placeholder="Nickname"
            />

            <Field
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="Phone number"
              keyboardType="phone-pad"
            />

            <Field
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
            />

            <Field
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              secureTextEntry
            />

            <Pressable
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleCompleteSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Create Account</Text>
              )}
            </Pressable>

            <Pressable
              onPress={() => router.replace("/(auth)/signup")}
              style={styles.backButton}
            >
              <Text style={styles.backText}>Back to Deriv login</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue} numberOfLines={1}>
        {value || "-"}
      </Text>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8B8B97"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: "#F7F5F6" },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 28 },
  header: { marginBottom: 18 },
  title: { fontSize: 30, fontWeight: "900", color: "#2A2230" },
  subtitle: { marginTop: 8, fontSize: 15, lineHeight: 22, color: "#7A7280" },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7DDE0",
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    gap: 16,
  },
  summaryLabel: { color: "#7A7280", fontSize: 13, fontWeight: "700" },
  summaryValue: {
    flex: 1,
    color: "#2A2230",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "right",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7DDE0",
    borderRadius: 14,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#2A2230",
    marginBottom: 16,
  },
  field: { marginBottom: 14 },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7A1F33",
    marginBottom: 8,
  },
  input: {
    minHeight: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E1D6D8",
    backgroundColor: "#FFF",
    paddingHorizontal: 14,
    color: "#2A2230",
    fontSize: 16,
  },
  button: {
    marginTop: 8,
    minHeight: 54,
    borderRadius: 12,
    backgroundColor: "#7A1F33",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "900" },
  backButton: { alignItems: "center", marginTop: 16, paddingVertical: 8 },
  backText: { color: "#7A1F33", fontSize: 14, fontWeight: "800" },
});