import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

type Session = {
  id: string;
  course: string;
  date: string;
  duration: number;
  notes: string;
};

const STORAGE_KEY = 'ASU_STUDY_SESSIONS';

export default function HomeScreen() {
  const [screen, setScreen] = useState('home');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [course, setCourse] = useState('');
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    async function loadSessions() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          setSessions(JSON.parse(saved));
        }
      } catch {
        setStorageError('Unable to load saved study sessions.');
      } finally {
        setLoading(false);
      }
    }

    loadSessions();
  }, []);

  const total = sessions.reduce(
    (sum, session) => sum + session.duration,
    0
  );

  async function saveSession() {
    if (saving || loading || storageError) return;

    const minutes = Number(duration);

    if (
      !course.trim() ||
      !date.trim() ||
      !Number.isFinite(minutes) ||
      minutes <= 0 ||
      !Number.isInteger(minutes)
    ) {
      setError('Please enter a course, date, and valid duration.');
      return;
    }

    const newSession: Session = {
      id: Date.now().toString(),
      course: course.trim(),
      date: date.trim(),
      duration: minutes,
      notes: notes.trim(),
    };

    const updatedSessions = [newSession, ...sessions];

    setSaving(true);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedSessions)
      );

      setSessions(updatedSessions);
      setCourse('');
      setDate('');
      setDuration('');
      setNotes('');
      setError('');
      setScreen('history');
    } catch {
      setError('Unable to save session. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function button(
    title: string,
    action: () => void,
    disabled = false
  ) {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          disabled && { opacity: 0.5 },
        ]}
        onPress={action}
        disabled={disabled}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.school}>
          ALBANY STATE UNIVERSITY
        </Text>

        <Text style={styles.title}>
          Study Habit Tracker
        </Text>

        <Text style={styles.subtitle}>
          Golden Rams Study Smart
        </Text>
      </View>

      {loading && (
        <Text style={styles.description}>
          Loading study sessions...
        </Text>
      )}

      {!!storageError && (
        <Text style={styles.error}>{storageError}</Text>
      )}

      {!loading && screen === 'home' && (
        <>
          <Text style={styles.heading}>
            Welcome, Golden Ram!
          </Text>

          <Text style={styles.description}>
            Stay focused and track your academic progress.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>
              Total Study Time
            </Text>

            <Text style={styles.number}>
              {total} minutes
            </Text>

            <Text style={styles.label}>
              {sessions.length} study{' '}
              {sessions.length === 1 ? 'session' : 'sessions'} completed
            </Text>
          </View>

          {button(
            'Log Study Session',
            () => setScreen('log'),
            !!storageError
          )}

          {button(
            'Study History',
            () => setScreen('history')
          )}
        </>
      )}

      {!loading && screen === 'log' && (
        <>
          <Text style={styles.heading}>
            Log Study Session
          </Text>

          <Text style={styles.label}>Course Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Computer Science"
            placeholderTextColor="#888888"
            value={course}
            onChangeText={setCourse}
          />

          <Text style={styles.label}>Study Date</Text>

          <TextInput
            style={styles.input}
            placeholder="MM/DD/YYYY"
            placeholderTextColor="#888888"
            value={date}
            onChangeText={setDate}
          />

          <Text style={styles.label}>
            Duration (minutes)
          </Text>

          <TextInput
            style={styles.input}
            placeholder="60"
            placeholderTextColor="#888888"
            keyboardType="numeric"
            value={duration}
            onChangeText={setDuration}
          />

          <Text style={styles.label}>Notes</Text>

          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="What did you study?"
            placeholderTextColor="#888888"
            multiline
            value={notes}
            onChangeText={setNotes}
          />

          {!!error && (
            <Text style={styles.error}>{error}</Text>
          )}

          {button(
            saving ? 'Saving...' : 'Save Study Session',
            saveSession,
            saving
          )}

          {button(
            'Back to Dashboard',
            () => {
              setError('');
              setScreen('home');
            },
            saving
          )}
        </>
      )}

      {!loading && screen === 'history' && (
        <>
          <Text style={styles.heading}>
            Study History
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>
              Total Study Time
            </Text>

            <Text style={styles.number}>
              {total} minutes
            </Text>
          </View>

          {sessions.length === 0 && (
            <Text style={styles.description}>
              No study sessions recorded yet.
            </Text>
          )}

          {sessions.map((session) => (
            <View key={session.id} style={styles.card}>
              <Text style={styles.heading}>
                {session.course}
              </Text>

              <Text style={styles.label}>
                Date: {session.date}
              </Text>

              <Text style={styles.label}>
                Duration: {session.duration} minutes
              </Text>

              <Text style={styles.label}>
                Notes: {session.notes || 'No notes'}
              </Text>
            </View>
          ))}

          {button(
            'Log Another Session',
            () => setScreen('log'),
            !!storageError
          )}

          {button(
            'Back to Dashboard',
            () => setScreen('home')
          )}
        </>
      )}

      <Text style={styles.footer}>
        Developed by Jayla Menefee | Group 5
      </Text>

      <Text style={styles.footerSmall}>
        Albany State University
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  content: {
    padding: 20,
    paddingTop: 80,
    paddingBottom: 100,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  header: {
    backgroundColor: '#0033A0',
    padding: 25,
    borderRadius: 18,
    marginBottom: 25,
    borderBottomWidth: 6,
    borderBottomColor: '#FFB81C',
  },
  school: {
    color: '#FFB81C',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 15,
  },
  heading: {
    color: '#0033A0',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    color: '#555555',
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#FFB81C',
  },
  label: {
    color: '#333333',
    fontSize: 16,
    marginBottom: 8,
  },
  number: {
    color: '#0033A0',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  button: {
    backgroundColor: '#0033A0',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 14,
    marginBottom: 18,
    fontSize: 16,
    color: '#222222',
  },
  notesInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  error: {
    color: '#B00020',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  footer: {
    color: '#666666',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 12,
  },
  footerSmall: {
    color: '#666666',
    textAlign: 'center',
    marginTop: 6,
    fontSize: 11,
  },
});
