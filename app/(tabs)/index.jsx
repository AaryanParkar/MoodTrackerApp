import React from "react";
import { StyleSheet, Text, FlatList, SafeAreaView } from "react-native";
import { Link } from "expo-router";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import PrimaryButton from "../../components/PrimaryButton";
import { palette } from "../../constants/Colors";
import { MOODS, useMood } from "../../context/MoodContext";

const dashedBorder = {
  borderStyle: "dashed",
  borderWidth: 2,
  borderColor: palette.border,
  borderRadius: 16,
  padding: 24,
  alignItems: "center",
  backgroundColor: "#fff",
};

export default function HomeScreen() {
  const { moods, getTodaysMood } = useMood();
  const todayMood = getTodaysMood();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Mood Tracker</Text>
      <Text style={styles.sectionTitle}>Today's Mood</Text>
      {todayMood ? (
        <Card style={{ marginBottom: 24 }}>
          <Text style={styles.todayMoodText}>
            {typeof todayMood.mood === "object" ? todayMood.mood.emoji : todayMood.mood}
          </Text>
          {todayMood.note ? (
            <Text style={styles.note}>📝 {todayMood.note}</Text>
          ) : null}
        </Card>
      ) : (
        <Text style={[dashedBorder, { marginBottom: 24, top: 10 }]}>
          No mood logged yet{"\n"}How are you feeling today?
        </Text>
      )}
      {!todayMood && (
        <Link href="/log-mood" asChild>
          <PrimaryButton title="Log Today's Mood" />
        </Link>
      )}
      <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Recent Moods</Text>
      {moods.length === 0 ? (
        <EmptyState
          iconName="bar-chart"
          title="No moods yet"
          subtitle="Start tracking your mood to see your history here."
        />
      ) : (
        <FlatList
          data={moods.slice(0, 5)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const moodObj =
              typeof item.mood === "object" && item.mood !== null
                ? item.mood
                : MOODS.find((m) => m.emoji === item.mood) || {};
            return (
              <Card style={styles.entry}>
                <Text style={styles.mood}>{moodObj.emoji || item.mood || "❓"}</Text>
                <Text style={styles.date}>{item.date}</Text>
                {item.note ? <Text style={styles.note}>📝{item.note}</Text> : null}
              </Card>
            );
          }}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: palette.primary,
    marginBottom: 24,
    top: 20,
    //textAlign: "center"
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    top: 10,
    color: palette.text,
    marginBottom: 12
  },
  todayMoodText: {
    fontSize: 48,
    textAlign: "center",
    marginBottom: 8
  },
  note: {
    fontSize: 16,
    color: palette.secondaryText,
    marginTop: 8,
    fontStyle: "italic"
  },
  emptyToday: {
    color: palette.secondaryText,
    fontSize: 16,
    textAlign: "center"
  },
  entry: {
    marginBottom: 12
  },
  mood: {
    fontSize: 28
  },
  date: {
    color: palette.secondaryText,
    fontSize: 14
  },
});