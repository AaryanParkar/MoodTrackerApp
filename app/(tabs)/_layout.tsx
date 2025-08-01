import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
import { MoodProvider } from '../../context/MoodContext';
export default function Layout() {
  return (
    <MoodProvider>
      <View style={{ flex: 1 }}>
        <Tabs
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size }) => {
              const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
                "index": "home",
                "history": "bar-chart",
                "stats": "stats-chart",
              };

              return (
                <Ionicons
                  name={icons[route.name] as keyof typeof Ionicons.glyphMap}
                  size={size}
                  color={color}
                />
              );
            },
            tabBarActiveTintColor: "#5e60ce",
            tabBarInactiveTintColor: "gray",
            headerTitleAlign: "center",
          })}
        >
          <Tabs.Screen name="index" options={{ title: "Home" }} />
          <Tabs.Screen name="history" options={{ title: "History" }} />
          <Tabs.Screen name="stats" options={{ title: "Stats" }} />
        </Tabs>
      </View>
    </MoodProvider>
  );
}
