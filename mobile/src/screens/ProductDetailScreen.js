import { useState, useEffect } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { fetchProduct, updateProduct, deleteProduct } from "../api/productService";
import { addToCart } from "../store/cartSlice";
import { toggleFavorite, selectFavoriteIds } from "../store/favoritesSlice";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavoriteIds);
  const { user } = useAuth();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isAdmin = user?.role === "admin";

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchProduct(productId).then((res) => {
      const p = { ...res.data, id: res.data._id, image: res.data.imageUrl };
      setProduct(p);
      setEditData(p);
    });
  }, [productId]);

  if (!product) return <ActivityIndicator color={theme.burgundy} style={{ marginTop: 60 }} />;

  const isFavorite = favorites.includes(product.id);
  const total = product.price * qty;

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: qty }));
    Alert.alert("Added", `${qty} × ${product.name} added to cart.`);
  };

  const handleSave = async () => {
    try {
      await updateProduct(product.id, { ...editData, price: Number(editData.price), stock: Number(editData.stock) });
      setProduct(editData);
      setIsEditing(false);
      Alert.alert("Saved", "Product updated.");
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not update.");
    }
  };

  const handleDelete = () => {
    Alert.alert("Delete product", `Delete "${product.name}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive", onPress: async () => {
          await deleteProduct(product.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.white }}>
      <Image source={{ uri: product.image }} style={[styles.img, { backgroundColor: theme.border }]} />
      <View style={styles.body}>
        <TouchableOpacity onPress={() => dispatch(toggleFavorite(product.id))} style={[styles.favBtn, { backgroundColor: theme.white }]}>
          <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={22} color={isFavorite ? "#d6264f" : theme.muted} />
        </TouchableOpacity>

        {isEditing ? (
          <View style={{ gap: 8 }}>
            <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} value={editData.name} onChangeText={(v) => setEditData({ ...editData, name: v })} />
            <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} value={editData.description} onChangeText={(v) => setEditData({ ...editData, description: v })} />
            <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} keyboardType="numeric" value={String(editData.price)} onChangeText={(v) => setEditData({ ...editData, price: v })} />
            <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} value={editData.imageUrl} onChangeText={(v) => setEditData({ ...editData, imageUrl: v })} />
            <TextInput style={[styles.input, { backgroundColor: theme.ivory, borderColor: theme.border, color: theme.text }]} keyboardType="numeric" value={String(editData.stock)} onChangeText={(v) => setEditData({ ...editData, stock: v })} />
            <TouchableOpacity style={[styles.mainBtn, { backgroundColor: theme.burgundy }]} onPress={handleSave}>
              <Text style={styles.mainBtnText}>{t("save")}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsEditing(false)}>
              <Text style={[styles.cancel, { color: theme.muted }]}>{t("cancel")}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={[styles.cat, { color: theme.gold }]}>{product.category}</Text>
            <Text style={[styles.name, { color: theme.burgundy }]}>{product.name}</Text>
            <Text style={[styles.price, { color: theme.burgundy }]}>{product.price.toLocaleString()} DA</Text>
            <Text style={[styles.desc, { color: theme.muted }]}>{product.description}</Text>

            <Text style={[styles.label, { color: theme.text }]}>{t("quantityLabel")}</Text>
            <View style={styles.qtyRow}>
              <TouchableOpacity style={[styles.qtyBtn, { borderColor: theme.border }]} onPress={() => setQty(Math.max(1, qty - 1))}>
                <Text style={{ color: theme.text }}>−</Text>
              </TouchableOpacity>
              <Text style={[styles.qtyValue, { color: theme.text }]}>{qty}</Text>
              <TouchableOpacity style={[styles.qtyBtn, { borderColor: theme.border }]} onPress={() => setQty(Math.min(99, qty + 1))}>
                <Text style={{ color: theme.text }}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.totalBox, { backgroundColor: theme.ivory }]}>
              <Text style={{ color: theme.muted }}>{qty} × {product.price.toLocaleString()} DA</Text>
              <Text style={[styles.totalValue, { color: theme.burgundy }]}>{total.toLocaleString()} DA</Text>
            </View>

            <TouchableOpacity style={[styles.mainBtn, { backgroundColor: theme.burgundy }]} onPress={handleAddToCart}>
              <Text style={styles.mainBtnText}>{t("addToCartBtn")} ({qty})</Text>
            </TouchableOpacity>

            {isAdmin && (
              <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
                <TouchableOpacity style={[styles.smallBtn, { backgroundColor: theme.gold }]} onPress={() => setIsEditing(true)}>
                  <Text style={styles.smallBtnText}>{t("edit")}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.smallBtn, { backgroundColor: "#b3261e" }]} onPress={handleDelete}>
                  <Text style={styles.smallBtnText}>{t("delete")}</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  img: { width: "100%", height: 320 },
  body: { padding: 20 },
  favBtn: { position: "absolute", top: -24, right: 16, width: 44, height: 44, borderRadius: 22, justifyContent: "center", alignItems: "center", elevation: 3 },
  cat: { fontSize: 12, textTransform: "uppercase" },
  name: { fontSize: 22, fontWeight: "700", marginVertical: 4 },
  price: { fontSize: 18, fontWeight: "700" },
  desc: { marginVertical: 14, lineHeight: 20 },
  label: { fontWeight: "600", marginBottom: 6 },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: 16, marginBottom: 16 },
  qtyBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, justifyContent: "center", alignItems: "center" },
  qtyValue: { fontSize: 16, fontWeight: "700" },
  totalBox: { borderRadius: 12, padding: 14, flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  totalValue: { fontWeight: "700", fontSize: 16 },
  mainBtn: { borderRadius: 30, padding: 14, alignItems: "center" },
  mainBtnText: { color: "#fff", fontWeight: "700" },
  smallBtn: { flex: 1, borderRadius: 20, padding: 10, alignItems: "center" },
  smallBtnText: { color: "#fff", fontWeight: "700" },
  input: { borderWidth: 1, borderRadius: 10, padding: 10 },
  cancel: { textAlign: "center", marginTop: 8 },
});
