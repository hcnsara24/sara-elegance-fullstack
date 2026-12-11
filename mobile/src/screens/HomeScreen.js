import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import AutoCarousel from "../components/AutoCarousel";
import ProductCarousel from "../components/ProductCarousel";
import { fetchProducts } from "../api/productService";

const bannerImages = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
];

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then((res) => setFeatured(res.data.map((p) => ({ ...p, id: p._id, image: p.imageUrl })).slice(0, 6)))
      .catch(() => {});
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.ivory }}>
      <View style={{ padding: 16, paddingTop: 50 }}>
        <AutoCarousel images={bannerImages} height={180} />
      </View>

      <View style={[styles.hero, { backgroundColor: theme.burgundyDark }]}>
        <Text style={[styles.heroSub, { color: theme.gold }]}>AUTUMN · WINTER 2026</Text>
        <Text style={styles.heroTitle}>Where elegance{"\n"}becomes your signature</Text>
        <TouchableOpacity style={[styles.heroBtn, { backgroundColor: theme.gold }]} onPress={() => navigation.jumpTo("Shop")}>
          <Text style={styles.heroBtnText}>{t("shop")}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ padding: 16 }}>
        <Text style={[styles.sectionTitle, { color: theme.burgundy }]}>{t("ourCollection")}</Text>
        <ProductCarousel
          products={featured}
          onSelect={(p) => navigation.navigate("Shop", { screen: "ProductDetail", params: { productId: p.id } })}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { margin: 16, borderRadius: 16, padding: 24 },
  heroSub: { fontSize: 11, letterSpacing: 2, fontWeight: "700" },
  heroTitle: { color: "#fff", fontSize: 22, fontWeight: "700", marginTop: 10, lineHeight: 28 },
  heroBtn: { borderRadius: 30, padding: 14, alignItems: "center", marginTop: 16 },
  heroBtnText: { color: "#fff", fontWeight: "700" },
  sectionTitle: { fontWeight: "700", fontSize: 16, marginBottom: 10 },
});
