//src/context/MoodContext.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useReducer } from 'react';

const MoodContext = createContext();

// Mood options
export const MOODS = [
    { id: "1", emoji: "😊", label: "Happy", color: "#fbbf24" },
    { id: "2", emoji: "😢", label: "Sad", color: "#60a5fa" },
    { id: "3", emoji: "😠", label: "Angry", color: "#f87171" },
    { id: "4", emoji: "😴", label: "Tired", color: "#a78bfa" },
    { id: "5", emoji: "😌", label: "Calm", color: "#34d399" },
];
// Initial state
const initialState = {
    moods: [],
    loading: false,
    error: null,
};

// Action types
const ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    SET_MOODS: 'SET_MOODS',
    ADD_MOOD: 'ADD_MOOD',
    SET_ERROR: 'SET_ERROR',
};

// Reducer
function moodReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_LOADING:
            return { ...state, loading: action.payload };
        case ACTIONS.SET_MOODS:
            return { ...state, moods: action.payload, loading: false };
        case ACTIONS.ADD_MOOD:
            return {
                ...state,
                moods: [action.payload, ...state.moods],
                loading: false
            };
        case ACTIONS.SET_ERROR:
            return { ...state, error: action.payload, loading: false };
        default:
            return state;
    }
}

// Helper functions
const formatDate = (date) => {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
};

const isToday = (dateString) => {
    const today = formatDate(new Date());
    return dateString === today;
};

export function MoodProvider({ children }) {
    const [state, dispatch] = useReducer(moodReducer, initialState);

    // Load moods from AsyncStorage on app start
    useEffect(() => {
        loadMoods();
    }, []);

    const loadMoods = async () => {
        try {
            dispatch({ type: ACTIONS.SET_LOADING, payload: true });
            const storedMoods = await AsyncStorage.getItem('MOOD_ENTRIES');
            if (storedMoods) {
                const parsedMoods = JSON.parse(storedMoods);
                dispatch({ type: ACTIONS.SET_MOODS, payload: parsedMoods });
            } else {
                dispatch({ type: ACTIONS.SET_MOODS, payload: [] });
            }
        } catch (error) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: 'Failed to load moods' });
        }
    };

    const saveMood = async (moodId, note = '') => {
        try {
            const today = formatDate(new Date());

            // Check if mood already exists for today
            const existingMoodIndex = state.moods.findIndex(mood => mood.date === today);
            if (existingMoodIndex !== -1) {
                throw new Error('You have already logged your mood for today!');
            }

            const selectedMood = MOODS.find(mood => mood.id === moodId);
            const newMoodEntry = {
                id: Date.now().toString() + Math.random().toString(36).slice(2), // always unique!
                date: today,
                mood: selectedMood, // should be an object with emoji/label/color
                note,
            };

            const updatedMoods = [newMoodEntry, ...state.moods];

            // Save to AsyncStorage
            await AsyncStorage.setItem('MOOD_ENTRIES', JSON.stringify(updatedMoods));

            // Update state
            dispatch({ type: ACTIONS.ADD_MOOD, payload: newMoodEntry });

            return { success: true };
        } catch (error) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
            return { success: false, error: error.message };
        }
    };

    const getTodaysMood = () => {
        return state.moods.find(mood => isToday(mood.date));
    };

    const getMoodStats = () => {
        const stats = MOODS.map(mood => ({
            ...mood,
            count: state.moods.filter(
                entry =>
                    (typeof entry.mood === "object" && entry.mood.emoji === mood.emoji) ||
                    entry.mood === mood.emoji
            ).length,
        }));
        return stats;
    };

    const value = {
        ...state,
        saveMood,
        getTodaysMood,
        getMoodStats,
        loadMoods,
    };

    return (
        <MoodContext.Provider value={value}>
            {children}
        </MoodContext.Provider>
    );
}

export function useMood() {
    const context = useContext(MoodContext);
    if (!context) {
        throw new Error('useMood must be used within a MoodProvider');
    }
    return context;
}
