import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { colors } from "../theme/colors";
import { loginUser } from "../api/authService";
import { useAuth } from "../context/AuthContext";

export default function SignInScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) return Alert.alert("Missing fields", "Enter your email and password.");
    setLoading(true);
    try {
      const res = await loginUser({ email, password });
      const { token, user } = res.data;
      await login(token, user.name, user.role);
    } catch (err) {
      Alert.alert("Sign in failed", err.response?.data?.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoCircle}><Text style={styles.logoLetter}>S</Text></View>
        <Text style={styles.brand}>Sara Elegance</Text>
        <Text style={styles.sub}>Welcome back</Text>

        <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.muted}
          autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor={colors.muted}
          secureTextEntry value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.button} onPress={handleSignIn} disabled={loading}>
          {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.buttonText}>Sign in</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}>New here? <Text style={{ fontWeight: "700" }}>Create an account</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: colors.ivory, justifyContent: "center", padding: 28 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, borderWidth: 1.5, borderColor: colors.gold, justifyContent: "center", alignItems: "center", alignSelf: "center", marginBottom: 10 },
  logoLetter: { fontSize: 28, fontStyle: "italic", fontWeight: "700", color: colors.burgundy },
  brand: { fontSize: 24, fontWeight: "700", color: colors.burgundy, textAlign: "center", fontStyle: "italic" },
  sub: { textAlign: "center", color: colors.muted, marginBottom: 28, marginTop: 4 },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, marginBottom: 12, fontSize: 15 },
  button: { backgroundColor: colors.burgundy, borderRadius: 30, padding: 15, alignItems: "center", marginTop: 8 },
  buttonText: { color: colors.white, fontWeight: "700", fontSize: 15 },
  link: { textAlign: "center", marginTop: 20, color: colors.text },
});
