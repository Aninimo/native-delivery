import { router } from "expo-router";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Start() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={require("../../assets/images/food.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>
            Fast delivery at{"\n"}your doorstep
          </Text>

          <Text style={styles.description}>
            Home delivery and online reservation{"\n"}
            system for restaurants
          </Text>
        </View>

        <TouchableOpacity 
          onPress={() => router.replace("/(tabs)")}
          style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Let's Explore</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25A244",
  },

  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 10,
    paddingBottom: 24,
  },

  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "90%",
    height: 320,
  },

  textContainer: {
    marginBottom: 35,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.5,
  },

  description: {
    marginTop: 16,
    color: "#DFF5E5",
    fontSize: 15,
    lineHeight: 23,
    fontWeight: "400",
    textAlign: "center",
  },

  button: {
    height: 60,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: "#25A244",
    fontSize: 17,
    fontWeight: "700",
  },
})