import React from "react";
import { Dimensions, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-chart-kit";
import EmptyState from "../../components/EmptyState";
import { palette } from "../../constants/Colors";
import { useMood } from "../../context/MoodContext";

export default function StatsScreen() {
  const { moods, getMoodStats } = useMood();
  const stats = getMoodStats();

  if (moods.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          iconName="stats-chart"
          title="No Stats Yet"
          subtitle="Start logging your moods to see your statistics here."
        />
      </SafeAreaView>
    );
  }

  const screenWidth = Dimensions.get("window").width;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Mood Stats</Text>
      <BarChart
        data={{
          labels: stats.map(stat => stat.emoji),
          datasets: [{ data: stats.map(stat => stat.count) }]
        }}
        width={screenWidth - 40}
        height={220}
        yAxisLabel=""
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(52, 211, 153, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          style: { borderRadius: 16 },
          propsForBackgroundLines: { stroke: "#e3e3e3" }
        }}
        style={{ marginVertical: 8, borderRadius: 16 }}
        fromZero
        showValuesOnTopOfBars
      />
      {stats.map(stat => (
        <View key={stat.id} style={styles.statRow}>
          <Text style={styles.emoji}>{stat.emoji}</Text>
          <Text style={styles.label}>{stat.label}</Text>
          <Text style={styles.count}>{stat.count}</Text>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: palette.primary,
    marginBottom: 24,
    top: 20,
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