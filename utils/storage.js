import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'MOOD_ENTRIES';

export const saveMood = async (entry) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const data = existing ? JSON.parse(existing) : [];

    // Only one entry per day – replace if already logged
    const today = entry.date;
    const updated = data.filter((item) => item.date !== today);
    updated.push(entry);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save mood:', error);
  }
};

export const getAllMoods = async () => {
  try {
    const result = await AsyncStorage.getItem(STORAGE_KEY);
    return result ? JSON.parse(result) : [];
  } catch (error) {
    console.error('Failed to load moods:', error);
    return [];
  }
};
