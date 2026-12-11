import { useRef, useEffect, useState } from "react";
import { View, Image, ScrollView, Dimensions, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width - 32;

export default function AutoCarousel({ images, height = 180, interval = 3000 }) {
  const scrollRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % images.length;
        scrollRef.current?.scrollTo({ x: next * ITEM_WIDTH, animated: true });
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <View>
      <ScrollView ref={scrollRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} scrollEnabled={false}>
        {images.map((uri, i) =>
          failed[i] ? (
            <View key={uri} style={[styles.placeholder, { width: ITEM_WIDTH, height }]} />
          ) : (
            <Image
              key={uri}
              source={{ uri }}
              style={{ width: ITEM_WIDTH, height, borderRadius: 16 }}
              onError={() => setFailed((f) => ({ ...f, [i]: true }))}
            />
          )
        )}
      </ScrollView>
      <View style={styles.dots}>
        {images.map((_, i) => <View key={i} style={[styles.dot, i === index && styles.dotActive]} />)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { backgroundColor: colors.border, borderRadius: 16 },
  dots: { flexDirection: "row", justifyContent: "center", marginTop: 10, gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.gold, width: 16 },
});
