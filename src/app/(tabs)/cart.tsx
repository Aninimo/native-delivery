import { CartContext } from "@/context/CartContext";
import { router } from "expo-router";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react-native";
import { useContext } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";


export default function Cart(){
  const { cart, addToCart, removeFromCart, clearCart } =
    useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const formatPrice = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "USD",
    });
  };

  return(
    <SafeAreaView style={styles.container}>
       <View style={styles.header}>
          <TouchableOpacity
             style={styles.backButton}
             onPress={() => router.back()}
             activeOpacity={0.7}
           >
            <ArrowLeft size={22} color="#222" />
         </TouchableOpacity>
         <View style={styles.headerInfo}>
           <Text style={styles.headerTitle}>My Cart</Text>      
           <Text style={styles.headerSubtitle}>{totalItems} {totalItems === 1 ? "item" : "itens"}</Text>
         </View>
         {cart.length > 0 && (
           <TouchableOpacity
             style={styles.clearButton}
             onPress={clearCart}
             activeOpacity={0.7}
           >
             <Trash2 size={19} color="#E53935" />
           </TouchableOpacity>
         )}
       </View>
       <View style={styles.content}>
         {cart.length === 0 ? (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <ShoppingBag size={42} color="#25A244" />
              </View>
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptyText}>Add many products delicious and the view here.</Text>
              <TouchableOpacity
                style={styles.shopButton}
                activeOpacity={0.8}
              >
                <Text style={styles.shopButtonText}>Explore products</Text>
              </TouchableOpacity>
            </View>
         ) : (
           <>
             <FlatList
               data={cart}
               keyExtractor={(item) => String(item.key)}
               showsVerticalScrollIndicator={false}
               contentContainerStyle={styles.listContent}
                renderItem={({ item }) => {
                  return(
                    <View style={styles.card}>
                      <View style={styles.imageContainer}>
                         <Image
                           source={item.image}
                           resizeMode="contain"
                           style={styles.image}
                        />
                      </View>
                       <View style={styles.itemContent}>
                          <View style={styles.itemHeader}>
                            <View style={styles.nameContainer}>
                              <Text
                                style={styles.itemName}
                                numberOfLines={2}
                               >
                                {item.name}
                              </Text>
                              <Text style={styles.itemCategory}>{item.category}</Text>
                            </View>
                            <TouchableOpacity
                              style={styles.deleteButton}
                              onPress={() => removeFromCart(item.key)}
                              activeOpacity={0.7}
                             >
                              <Trash2 size={17} color="#EF4444" />
                            </TouchableOpacity>
                          </View>
                          <View style={styles.itemFoodHeader}>
                            <View style={styles.itemFood}>
                              <TouchableOpacity
                                onPress={() =>
                                 removeFromCart(item.key)
                                }
                              >
                               <Text>−</Text>
                              </TouchableOpacity>
                              <Text>{item.quantity}</Text>
                              <TouchableOpacity
                                onPress={() =>
                                  addToCart(item, 1)
                                }
                              >
                               <Text>+</Text>
                              </TouchableOpacity>
                            </View>
                            <Text style={styles.itemPrice}>{formatPrice(item.price * item.quantity)}</Text>
                          </View>
                       </View>
                    </View>
                  )
                }}
             />
             <View style={styles.summary}>
               <TouchableOpacity
                  style={styles.checkoutButton}
                  activeOpacity={0.85}
                >
                  <Text style={styles.checkoutText}>Go to payment</Text>
                  <Text style={styles.checkoutPrice}>{formatPrice(total)}</Text>
              </TouchableOpacity>
             </View>
           </>
         )}
       </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9F8",
  },

  header: {
    height: 76,
    paddingHorizontal: 20,

    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F6F5",
  },

   headerInfo: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#181818",
  },

  headerSubtitle: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "500",
    color: "#999999",
  },

  clearButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF1F1",
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingBottom: 80,
  },

  emptyIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF7ED",
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#222222",

    textAlign: "center",
  },

  emptyText: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: "#999999",
    textAlign: "center",
  },

  shopButton: {
    height: 48,
    paddingHorizontal: 22,
    borderRadius: 15,
    backgroundColor: "#25A244",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },

  shopButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  listContent: {
    paddingTop: 14,
    paddingBottom: 12,
  },

  card: {
    minHeight: 125,
    padding: 12,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0F1F0",
    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 18,
    backgroundColor: "#F4FAF5",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 85,
    height: 85,
  },

  itemContent: {
    flex: 1,
    marginLeft: 14,
    height: 100,
    justifyContent: "space-between",
  },

  itemHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

   itemPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: "#25A244",
  },

  nameContainer: {
    flex: 1,
    marginRight: 8,
  },

  itemName: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "800",
    color: "#181818",
  },

  itemCategory: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "500",
    color: "#A0A0A0",
  },

  itemFoodHeader: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  itemFood: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },

  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF2F2",
  },

  summary: {
    paddingTop: 16,
    paddingBottom: 12,
  },

  summaryValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
  },

  checkoutButton: {
    height: 58,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: "#25A244",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    shadowColor: "#25A244",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  checkoutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  checkoutPrice: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
})
