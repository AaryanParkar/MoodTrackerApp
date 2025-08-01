import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import { palette } from "../constants/Colors";

interface Props {
  title: string;
  subtitle: string;
  /** Optional local image source */
  icon?: ImageSourcePropType;
  /** Optional Ionicons name if no local image */
  iconName?: keyof typeof Ionicons.glyphMap;
}

export default function EmptyState({ icon, iconName, title, subtitle }: Props) {
  return (
    <View style={styles.wrapper}>
      {icon ? (
        <Image source={icon} style={styles.icon} resizeMode="contain" />
      ) : iconName ? (
        <View style={{ marginBottom: 20 }}>
          <Ionicons name={iconName} size={120} color={palette.border} />
        </View>
      ) : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: palette.textMedium,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: palette.textLight,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
