import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { colors } from "../theme/colors";
import { registerUser } from "../api/authService";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) return Alert.alert("Missing fields", "Fill in all fields.");
    if (password.length < 6) return Alert.alert("Weak password", "At least 6 characters.");
    setLoading(true);
    try {
      await registerUser({ name, email, password });
      Alert.alert("Account created", "You can now sign in.", [
        { text: "OK", onPress: () => navigation.navigate("SignIn") },
      ]);
    } catch (err) {
      Alert.alert("Registration failed", err.response?.data?.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Join Sara Elegance</Text>
      <TextInput style={styles.input} placeholder="Full name" placeholderTextColor={colors.muted} value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.muted} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor={colors.muted} secureTextEntry value={password} onChangeText={setPassword} />

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.buttonText}>Register</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
        <Text style={styles.link}>Already have an account? <Text style={{ fontWeight: "700" }}>Sign in</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.ivory, justifyContent: "center", padding: 28 },
  brand: { fontSize: 22, fontWeight: "700", color: colors.burgundy, textAlign: "center", marginBottom: 28 },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, marginBottom: 12, fontSize: 15 },
  button: { backgroundColor: colors.burgundy, borderRadius: 30, padding: 15, alignItems: "center", marginTop: 8 },
  buttonText: { color: colors.white, fontWeight: "700", fontSize: 15 },
  link: { textAlign: "center", marginTop: 20, color: colors.text },
});
