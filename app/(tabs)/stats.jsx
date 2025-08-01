import React from "react";
import { StyleSheet, Text, View } from "react-native";
import EmptyState from "../../components/EmptyState";
import { palette } from "../../constants/Colors";
import { useMood, MOODS } from "../../context/MoodContext";

export default function StatsScreen() {
  const { moods, getMoodStats } = useMood();
  const stats = getMoodStats();

  if (moods.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          iconName="stats-chart"
          title="No Stats Yet"
          subtitle="Start logging your moods to see your statistics here."
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mood Stats</Text>
      {stats.map((stat) => (
        <View key={stat.id} style={styles.statRow}>
          <Text style={styles.emoji}>{stat.emoji}</Text>
          <Text style={styles.label}>{stat.label}</Text>
          <Text style={styles.count}>{stat.count}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: palette.primary,
    marginBottom: 24,
    top: 20,
    //textAlign: "center"
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    top: 20,
  },
  emoji: {
    fontSize: 32,
    marginRight: 12
  },
  label: {
    fontSize: 16,
    flex: 1,
    color: palette.text
  },
  count: {
    fontSize: 18,
    fontWeight: "bold",
    color: palette.primary
  },
});