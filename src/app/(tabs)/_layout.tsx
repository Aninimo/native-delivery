import { Tabs } from "expo-router";
import {
  Heart,
  House,
  ShoppingBag,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "#25A244",
        tabBarInactiveTintColor: "#A1A1A1",

        tabBarShowLabel: true,

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 2,
        },

        tabBarStyle: {
          height: 72,

          paddingTop: 8,
          paddingBottom: 10,

          backgroundColor: "#FFFFFF",

          borderTopWidth: 1,
          borderTopColor: "#F0F0F0",

          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: -3,
          },
          shadowOpacity: 0.04,
          shadowRadius: 8,

          elevation: 8,
        },

        tabBarItemStyle: {
          paddingVertical: 2,
        },

        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",

          tabBarIcon: ({ color, focused }) => (
            <House
              size={23}
              color={color}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favoritos",

          tabBarIcon: ({ color, focused }) => (
            <Heart
              size={23}
              color={color}
              strokeWidth={focused ? 2.5 : 2}
              fill={focused ? "#25A244" : "transparent"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",

          tabBarIcon: ({ color, focused }) => (
            <ShoppingBag
              size={23}
              color={color}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />
    </Tabs>
  );
}