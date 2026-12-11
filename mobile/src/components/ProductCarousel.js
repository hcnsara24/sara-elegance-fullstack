import { useRef, useEffect } from "react";
import { Image, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

const CARD_WIDTH = 140;

export default function ProductCarousel({ products, onSelect, interval = 2500 }) {
  const scrollRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (products.length === 0) return;
    const timer = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % products.length;
      scrollRef.current?.scrollTo({ x: indexRef.current * (CARD_WIDTH + 12), animated: true });
    }, interval);
    return () => clearInterval(timer);
  }, [products]);

  return (
    <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
      {products.map((p) => (
        <TouchableOpacity key={p.id} style={styles.card} onPress={() => onSelect(p)}>
          <Image source={{ uri: p.image }} style={styles.img} />
          <Text numberOfLines={1} style={styles.name}>{p.name}</Text>
          <Text style={styles.price}>{p.price.toLocaleString()} DA</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { width: CARD_WIDTH, backgroundColor: colors.white, borderRadius: 12, padding: 8, borderWidth: 1, borderColor: colors.border },
  img: { width: "100%", height: 110, borderRadius: 8, marginBottom: 6, backgroundColor: colors.border },
  name: { fontWeight: "600", fontSize: 13 },
  price: { color: colors.burgundy, fontWeight: "700", fontSize: 13 },
});
