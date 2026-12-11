import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { selectCartItems, selectCartTotal, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from "../store/cartSlice";

export default function CartScreen() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <View style={[styles.container, { backgroundColor: theme.ivory }]}>
      <Text style={[styles.title, { color: theme.burgundy }]}>{t("yourCart")}</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={[styles.empty, { color: theme.muted }]}>{t("cartEmpty")}</Text>}
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: theme.white, borderColor: theme.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "700", color: theme.text }}>{item.name}</Text>
              <Text style={{ color: theme.muted, marginVertical: 2 }}>{item.price.toLocaleString()} DA</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={[styles.qtyBtn, { borderColor: theme.border }]} onPress={() => dispatch(decreaseQuantity(item.id))}><Text style={{ color: theme.text }}>−</Text></TouchableOpacity>
                <Text style={{ marginHorizontal: 10, color: theme.text }}>{item.quantity}</Text>
                <TouchableOpacity style={[styles.qtyBtn, { borderColor: theme.border }]} onPress={() => dispatch(increaseQuantity(item.id))}><Text style={{ color: theme.text }}>+</Text></TouchableOpacity>
              </View>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={{ fontWeight: "700", color: theme.burgundy }}>{(item.price * item.quantity).toLocaleString()} DA</Text>
              <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
                <Text style={styles.remove}>{t("delete")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={[styles.footer, { borderColor: theme.border }]}>
          <View style={styles.totalRow}>
            <Text style={{ fontSize: 16, color: theme.text }}>{t("totalLabel")}</Text>
            <Text style={{ fontWeight: "700", fontSize: 18, color: theme.burgundy }}>{total.toLocaleString()} DA</Text>
          </View>
          <TouchableOpacity style={[styles.checkoutBtn, { backgroundColor: theme.burgundy }]} onPress={() => Alert.alert("Demo only", "No payment in this lab.")}>
            <Text style={styles.checkoutText}>{t("checkoutBtn")}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => dispatch(clearCart())}>
            <Text style={[styles.clear, { color: theme.muted }]}>{t("clearCartBtn")}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 16 },
  empty: { textAlign: "center", marginTop: 40 },
  row: { flexDirection: "row", borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, justifyContent: "center", alignItems: "center" },
  remove: { color: "#b3261e", fontSize: 12, marginTop: 8 },
  footer: { borderTopWidth: 1, paddingTop: 16 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  checkoutBtn: { borderRadius: 30, padding: 14, alignItems: "center" },
  checkoutText: { color: "#fff", fontWeight: "700" },
  clear: { textAlign: "center", marginTop: 10 },
});
