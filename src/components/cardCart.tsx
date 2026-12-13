import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export function CardCart() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/food.png")}
          resizeMode="contain"
          style={styles.image}
        />
      </View>

      <View style={styles.content}>
        <View>
          <Text style={styles.name} numberOfLines={1}>
            Food Name
          </Text>

          <Text style={styles.category} numberOfLines={1}>
            Category
          </Text>
        </View>

        <View style={styles.bottom}>
          <View>
            <Text style={styles.priceLabel}>Preço</Text>
            <Text style={styles.price}>R$ 27,30</Text>
          </View>

          <View style={styles.quantity}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>−</Text>
            </Pressable>

            <Text style={styles.quantityText}>1</Text>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFFFFF",
    borderRadius: 20,

    padding: 12,
    marginVertical: 6,

    borderWidth: 1,
    borderColor: "#F0F0F0",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,

    elevation: 2,
  },

  imageContainer: {
    width: 96,
    height: 96,

    borderRadius: 16,
    backgroundColor: "#F7F8F7",

    alignItems: "center",
    justifyContent: "center",

    overflow: "hidden",
  },

  image: {
    width: 82,
    height: 82,
  },

  content: {
    flex: 1,
    minHeight: 96,

    marginLeft: 14,

    justifyContent: "space-between",
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#181818",

    letterSpacing: -0.3,
  },

  category: {
    marginTop: 5,

    fontSize: 13,
    fontWeight: "500",
    color: "#999999",
  },

  bottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",

    marginTop: 12,
  },

  priceLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A0A0A0",

    marginBottom: 1,
  },

  price: {
    fontSize: 16,
    fontWeight: "800",
    color: "#25A244",

    letterSpacing: -0.2,
  },

  quantity: {
    flexDirection: "row",
    alignItems: "center",

    height: 38,

    paddingHorizontal: 4,

    backgroundColor: "#F5F6F5",

    borderRadius: 19,

    borderWidth: 1,
    borderColor: "#EEEEEE",
  },

  button: {
    width: 30,
    height: 30,

    borderRadius: 15,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#25A244",
  },

  buttonPressed: {
    backgroundColor: "#1E8A3A",
    transform: [{ scale: 0.94 }],
  },

  buttonText: {
    color: "#FFFFFF",

    fontSize: 19,
    fontWeight: "700",

    lineHeight: 21,
  },

  quantityText: {
    width: 30,

    textAlign: "center",

    fontSize: 14,
    fontWeight: "700",
    color: "#242424",
  },
});
