import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { colors } from "../theme/colors";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Text style={styles.logoLetter}>S</Text>
      </View>
      <Text style={styles.brand}>Sara Elegance</Text>
      <Text style={styles.tag}>WOMEN'S FASHION</Text>
      <ActivityIndicator color={colors.gold} style={{ marginTop: 24 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.burgundyDark, justifyContent: "center", alignItems: "center" },
  logoCircle: { width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: colors.gold, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  logoLetter: { fontSize: 36, fontStyle: "italic", fontWeight: "700", color: colors.white },
  brand: { fontSize: 26, fontWeight: "700", color: colors.white, fontStyle: "italic" },
  tag: { fontSize: 11, letterSpacing: 3, color: colors.gold, marginTop: 4 },
});
