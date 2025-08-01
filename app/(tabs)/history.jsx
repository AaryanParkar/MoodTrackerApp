import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import { palette } from "../../constants/Colors";
import { MOODS, useMood } from "../../context/MoodContext";

export default function HistoryScreen() {
  const { moods } = useMood();

  const getLabel = (moodObjOrEmoji) => {
    if (typeof moodObjOrEmoji === "object" && moodObjOrEmoji !== null) {
      return moodObjOrEmoji.label;
    }
    const found = MOODS.find((m) => m.emoji === moodObjOrEmoji);
    return found ? found.label : "Unknown";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mood History</Text>
      {moods.length === 0 ? (
        <EmptyState
          iconName="bar-chart"
          title="No Mood History"
          subtitle="Start logging your moods to see your history here."
        />
      ) : (
        <FlatList
          data={moods}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.entry}>
              <View style={styles.row}>
                <Text style={styles.mood}>
                  {typeof item.mood === "object" && item.mood !== null
                    ? item.mood.emoji
                    : item.mood || "❓"}
                </Text>
                <View style={styles.info}>
                  <Text style={styles.label}>{getLabel(item.mood)}</Text>
                  <Text style={styles.date}>{item.date}</Text>
                </View>
              </View>
              {item.note ? <Text style={styles.note}>📝 {item.note}</Text> : null}
            </Card>
          )}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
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
  entry: {
    marginBottom: 12
  },
  row: {
    flexDirection: "row",
    alignItems: "center"
  },
  mood: {
    fontSize: 32,
    marginRight: 12
  },
  info: {
    flex: 1
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: palette.text
  },
  date: {
    fontSize: 14,
    color: palette.secondaryText
  },
  note: {
    fontSize: 14,
    color: palette.secondaryText,
    marginTop: 8,
    fontStyle: "italic"
  },
});