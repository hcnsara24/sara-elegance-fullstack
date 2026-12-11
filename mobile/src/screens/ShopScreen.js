import { useState, useCallback } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { fetchProducts, createProduct } from "../api/productService";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["All", "Clothes", "Accessories", "Shoes"];

export default function ShopScreen({ navigation }) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", description: "", price: "", category: "Clothes", imageUrl: "", stock: "" });

  const load = () => {
    setLoading(true);
    setError(null);
    fetchProducts()
      .then((res) => setProducts(res.data.map((p) => ({ ...p, id: p._id, image: p.imageUrl }))))
      .catch(() => setError("Could not load products. Pull down to retry."))
      .finally(() => setLoading(false));
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const handleAdd = async () => {
    try {
      await createProduct({ ...newProduct, price: Number(newProduct.price), stock: Number(newProduct.stock) });
      setShowAddForm(false);
      setNewProduct({ name: "", description: "", price: "", category: "Clothes", imageUrl: "", stock: "" });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Could not create product.");
    }
  };

  const visible = products.filter(
    (p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.ivory }]}>
      <Text style={[styles.title, { color: theme.burgundy }]}>{t("ourCollection")}</Text>

      <TextInput
        style={[styles.search, { backgroundColor: theme.white, borderColor: theme.border, color: theme.text }]}
        placeholder={t("searchPlaceholder")}
        placeholderTextColor={theme.muted}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.chips}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.chip, { backgroundColor: theme.white, borderColor: theme.border }, category === c && { backgroundColor: theme.burgundy, borderColor: theme.burgundy }]}
            onPress={() => setCategory(c)}
          >
            <Text style={{ color: category === c ? "#fff" : theme.text, fontSize: 13 }}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {isAdmin && (
        <View style={{ marginBottom: 12 }}>
          <TouchableOpacity style={[styles.addToggle, { backgroundColor: theme.burgundy }]} onPress={() => setShowAddForm(!showAddForm)}>
            <Text style={styles.addToggleText}>{showAddForm ? t("cancel") : t("addProductBtn")}</Text>
          </TouchableOpacity>
          {showAddForm && (
            <View style={[styles.addForm, { backgroundColor: theme.white, borderColor: theme.border }]}>
              <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} placeholder="Name" placeholderTextColor={theme.muted} value={newProduct.name} onChangeText={(v) => setNewProduct({ ...newProduct, name: v })} />
              <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} placeholder="Description" placeholderTextColor={theme.muted} value={newProduct.description} onChangeText={(v) => setNewProduct({ ...newProduct, description: v })} />
              <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} placeholder="Price" placeholderTextColor={theme.muted} keyboardType="numeric" value={newProduct.price} onChangeText={(v) => setNewProduct({ ...newProduct, price: v })} />
              <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} placeholder="Image URL" placeholderTextColor={theme.muted} value={newProduct.imageUrl} onChangeText={(v) => setNewProduct({ ...newProduct, imageUrl: v })} />
              <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} placeholder="Stock" placeholderTextColor={theme.muted} keyboardType="numeric" value={newProduct.stock} onChangeText={(v) => setNewProduct({ ...newProduct, stock: v })} />
              <TouchableOpacity style={[styles.addToggle, { backgroundColor: theme.burgundy }]} onPress={handleAdd}>
                <Text style={styles.addToggleText}>{t("create")}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {loading && <ActivityIndicator color={theme.burgundy} style={{ marginTop: 20 }} />}
      {error && <Text style={[styles.empty, { color: theme.muted }]}>{error}</Text>}

      {!loading && !error && (
        <FlatList
          data={visible}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
          ListEmptyComponent={<Text style={[styles.empty, { color: theme.muted }]}>{t("noProductFound")}</Text>}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: theme.white, borderColor: theme.border }]}
              onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
            >
              <Image source={{ uri: item.image }} style={styles.cardImg} />
              <Text style={{ fontSize: 10, color: theme.gold, textTransform: "uppercase" }}>{item.category}</Text>
              <Text style={{ fontWeight: "600", color: theme.text, marginVertical: 2 }} numberOfLines={1}>{item.name}</Text>
              <Text style={{ fontWeight: "700", color: theme.burgundy }}>{item.price.toLocaleString()} DA</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 14 },
  search: { borderWidth: 1, borderRadius: 30, padding: 12, marginBottom: 12 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  chip: { paddingVertical: 7, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1 },
  addToggle: { borderRadius: 20, padding: 10, alignItems: "center" },
  addToggleText: { color: "#fff", fontWeight: "700" },
  addForm: { borderRadius: 12, padding: 12, marginTop: 10, gap: 8, borderWidth: 1 },
  input: { borderWidth: 1, borderRadius: 10, padding: 10 },
  card: { flex: 1, borderRadius: 12, padding: 8, borderWidth: 1 },
  cardImg: { width: "100%", height: 120, borderRadius: 8, marginBottom: 6, backgroundColor: "#eadfd3" },
  empty: { textAlign: "center", marginTop: 30 },
});
