import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FoodCard } from "@/components/foodCard";
import { Search } from "@/components/search";
import { categories } from "@/data/categories";
import { foods } from "@/data/foods";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Foods");

  const filteredFoods =
    selectedCategory === "Foods"
      ? foods
      : foods.filter((food) => food.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>What are you craving?</Text>

        <Text style={styles.title}>
          Find your food 🍔
        </Text>
      </View>

      <Search />

      <View style={styles.section}>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.key}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item.name)}
            >
              <Text
                style={[
                  styles.categoryName,
                  selectedCategory === item.name &&
                    styles.categorySelected,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.foodContainer}>
        <FlatList
          data={filteredFoods}
          keyExtractor={(item) => item.key}
          numColumns={2}
          contentContainerStyle={styles.foodList}
          columnWrapperStyle={styles.foodRow}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <FoodCard item={item} />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 25,
  },

  subtitle: {
    fontSize: 15,
    color: "#25A244",
    marginBottom: 6,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1A1A1A",
  },

  section: {
    marginTop: 5,
  },

  categoryList: {
    paddingHorizontal: 20,
    gap: 40,
    paddingBottom: 10,
  },

  categoryName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  categorySelected: {
    color: "#25A244",
  },

  foodContainer: {
    flex: 1,
  },

  foodList: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },

  foodRow: {
    justifyContent: "space-between",
    marginBottom: 20,
  },
});