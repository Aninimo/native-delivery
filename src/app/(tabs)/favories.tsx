import { Heart } from "lucide-react-native";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";


import { useFavorites } from "@/context/FavoritesContext";
import { foods } from "@/data/foods";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  const favoriteFoods = foods.filter((food) =>
    favorites.includes(food.key)
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Favorites</Text>

      {favoriteFoods.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            No favorites yet
          </Text>

          <Text style={styles.emptyText}>
            The products you favorite will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteFoods}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="contain"
              />

              <View style={styles.info}>
                <Text style={styles.name}>
                  {item.name}
                </Text>

                <Text style={styles.category}>
                  {item.category}
                </Text>

                <Text style={styles.price}>
                  R$ {item.price.toFixed(2).replace(".", ",")}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(item.key)}
              >
                <Text style={styles.heart}><Heart/></Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },

  list: {
    padding: 20,
    gap: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 20,
    padding: 15,
  },

  image: {
    width: 80,
    height: 80,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  category: {
    marginTop: 4,
    fontSize: 13,
    color: "#9CA3AF",
  },

  price: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "800",
    color: "#25A244",
  },

  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
  },

  heart: {
    color: "#EF4444",
    fontSize: 22,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  emptyText: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
  },
});
