import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Heart, Minus, Plus } from "lucide-react-native";
import { useContext, useState } from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { CartContext } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { foods } from "@/data/foods";

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [quantity, setQuantity] = useState(1);

  const product = foods.find(
    (food) => String(food.key) === String(id)
  );

  const { addToCart } = useContext(CartContext);

  const { toggleFavorite, isFavorite } = useFavorites();

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Product dont find.
          </Text>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>
              Voltar
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(product.key);

  const totalPrice = product.price * quantity;

  function increaseQuantity() {
    setQuantity((current) => current + 1);
  }

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconButton}
        >
          <ArrowLeft size={22} color="#1F2937" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Food Details
        </Text>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => toggleFavorite(product.key)}
        >
          <Heart
            size={22}
            color="#EF4444"
            fill={favorite ? "#EF4444" : "transparent"}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={product.image}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              {product.name}
            </Text>

            <Text style={styles.category}>
              {product.category}
            </Text>
          </View>

          <Text style={styles.price}>
            R$ {product.price.toFixed(2).replace(".", ",")}
          </Text>
        </View>

        <Text style={styles.description}>
          A delicious {product.name.toLowerCase()} made with
          fresh ingredients and our special sauce.
        </Text>

        <View style={styles.quantityRow}>
          <Text style={styles.quantityLabel}>
            Quantity
          </Text>

          <View style={styles.quantityControl}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={decreaseQuantity}
            >
              <Minus size={18} color="#25A244" />
            </TouchableOpacity>

            <Text style={styles.quantity}>
              {quantity}
            </Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={increaseQuantity}
            >
              <Plus size={18} color="#25A244" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => {
            addToCart(product, quantity)
          }}
        >
          <Text style={styles.cartText}>
            Add to cart
          </Text>

          <Text style={styles.cartPrice}>
            R$ {totalPrice.toFixed(2).replace(".", ",")}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25A244",
  },

  header: {
    height: 70,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  imageContainer: {
    height: 280,
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "85%",
    height: "85%",
  },

  content: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 24,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  titleContainer: {
    flex: 1,
    marginRight: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
  },

  category: {
    marginTop: 5,
    fontSize: 14,
    color: "#9CA3AF",
    fontWeight: "500",
  },

  price: {
    fontSize: 20,
    fontWeight: "800",
    color: "#25A244",
  },

  description: {
    marginTop: 18,
    fontSize: 15,
    lineHeight: 23,
    color: "#6B7280",
  },

  quantityRow: {
    marginTop: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  quantityLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  quantityButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#EAF7ED",
    alignItems: "center",
    justifyContent: "center",
  },

  quantity: {
    minWidth: 20,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  cartButton: {
    marginTop: "auto",
    height: 60,
    borderRadius: 20,
    backgroundColor: "#25A244",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
  },

  cartText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  cartPrice: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  errorContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 20,
  },

  backButton: {
    backgroundColor: "#25A244",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },

  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
