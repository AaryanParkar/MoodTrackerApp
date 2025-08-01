import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { palette } from "../constants/Colors";
import { MOODS, useMood } from "../context/MoodContext";
type Mood = {
  id: string;
  label: string;
  emoji: string;
  color: string;
};
export default function LogMoodScreen() {
  const { saveMood } = useMood();
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);


  const handleSave = async () => {
    if (!selectedMood) {
      Alert.alert("Select Mood", "Please select a mood before saving.");
      return;
    }
    setSaving(true);
    const result = await saveMood(selectedMood.id, note.trim());
    setSaving(false);

    if (result.success) {
      Alert.alert("Mood Saved!", "Your mood has been logged successfully.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } else {
      Alert.alert("Error", result.error || "Failed to save mood");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>How are you feeling today?</Text>
      <View style={styles.moodsRow}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.id}
            style={[
              styles.moodButton,
              String(selectedMood?.id) === String(mood.id) && { borderColor: mood.color, borderWidth: 3, transform: [{ scale: 1.08 }] },
            ]}
            onPress={() => setSelectedMood({ ...mood, id: String(mood.id) })}
          >
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            <Text style={styles.moodLabel}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.input}
        placeholder="Add a note (optional)"
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={4}
        maxLength={200}
      />
      <PrimaryButton
        title={saving ? "Saving..." : "Save Mood"}
        onPress={handleSave}
        disabled={!selectedMood || saving}
        style={{ marginTop: 24 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    backgroundColor: palette.background, 
    padding: 20 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    color: palette.text, 
    marginBottom: 20, 
    textAlign: "center" 
  },
  moodsRow: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    justifyContent: "space-between", 
    marginBottom: 24 
  },
  moodButton: {
    width: "18%",
    aspectRatio: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: palette.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  moodEmoji: { 
    fontSize: 28, 
    marginBottom: 4 
  },
  moodLabel: { 
    fontSize: 12, 
    fontWeight: "500", 
    color: palette.text, 
    textAlign: "center" 
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: palette.text,
    borderWidth: 1,
    borderColor: palette.border,
    minHeight: 80,
    marginBottom: 12,
  },
});