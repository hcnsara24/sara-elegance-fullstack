import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { fetchProducts } from "../api/productService";
import { selectFavoriteIds, toggleFavorite } from "../store/favoritesSlice";
import { addToCart } from "../store/cartSlice";

export default function FavoritesScreen() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const ids = useSelector(selectFavoriteIds);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((res) => setProducts(res.data.map((p) => ({ ...p, id: p._id, image: p.imageUrl }))));
  }, []);

  const favorites = products.filter((p) => ids.includes(p.id));

  return (
    <View style={[styles.container, { backgroundColor: theme.ivory }]}>
      <View style={styles.titleRow}>
        <Ionicons name="heart" size={20} color={theme.burgundy} style={{ marginRight: 8 }} />
        <Text style={[styles.title, { color: theme.burgundy }]}>{t("myFavorites")}</Text>
      </View>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={[styles.empty, { color: theme.muted }]}>{t("favoritesEmptyText")}</Text>}
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: theme.white, borderColor: theme.border }]}>
            <Image source={{ uri: item.image }} style={styles.img} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={{ fontWeight: "700", color: theme.text }}>{item.name}</Text>
              <Text style={{ color: theme.muted, marginVertical: 2 }}>{item.price.toLocaleString()} DA</Text>
              <TouchableOpacity style={[styles.mini, { backgroundColor: theme.burgundy }]} onPress={() => dispatch(addToCart(item))}>
                <Text style={styles.miniText}>{t("addToCartBtn")}</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => dispatch(toggleFavorite(item.id))}>
              <Text style={styles.remove}>{t("delete")}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  titleRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 20, fontWeight: "700" },
  empty: { textAlign: "center", marginTop: 40 },
  row: { flexDirection: "row", borderRadius: 12, padding: 10, marginBottom: 10, alignItems: "center", borderWidth: 1 },
  img: { width: 56, height: 68, borderRadius: 8, backgroundColor: "#eadfd3" },
  mini: { borderRadius: 16, paddingVertical: 4, paddingHorizontal: 10, alignSelf: "flex-start", marginTop: 4 },
  miniText: { color: "#fff", fontSize: 12 },
  remove: { color: "#b3261e", fontSize: 12 },
});
