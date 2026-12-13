import { router } from "expo-router";
import { Plus } from 'lucide-react-native';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { CartContext } from "@/context/CartContext";
import { FoodProps } from '@/data/foods';
import { useContext } from "react";

interface FoodCardProps {
  item: FoodProps;
}

export function FoodCard({ item }: FoodCardProps) {
  const { addToCart } = useContext(CartContext);

  function handleAddToCart(){
    addToCart(item);
  }

  return (
    <TouchableOpacity
      onPress={() => router.push(`/food/${item.key}`)}
      style={styles.card}>
      <Image
        source={item.image}
        style={styles.foodImage}
      />

      <Text style={styles.name}>
        {item.name}
      </Text>

      <View style={styles.bottomCard}>
        <Text style={styles.price}>
          ${item.price}
        </Text>

        <TouchableOpacity
          onPress={handleAddToCart} 
          style={styles.button}>
          <Plus size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#e9edc9',
    borderRadius: 16,
    padding: 12,
  },

  foodImage: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 8,
  },

  bottomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#25a244',
  },

  button: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#25a244',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
