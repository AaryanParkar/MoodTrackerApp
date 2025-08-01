import { Stack } from "expo-router";
import React from "react";
import { MoodProvider } from "../context/MoodContext";

export default function RootLayout() {
  return (
    <MoodProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </MoodProvider>
  );
}