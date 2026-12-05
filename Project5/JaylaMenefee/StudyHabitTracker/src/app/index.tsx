
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Session = {
  id: string;
  course: string;
  date: string;
  duration: number;
  location: string;
  notes: string;
};

type Screen = 'home' | 'log' | 'history';

const prototypes = {
  home: require('../../assets/prototypes/main dashboard.png'),
  log: require('../../assets/prototypes/log_study_session.png'),
  history: require('../../assets/prototypes/study_history.png'),
};

export default function HomeScreen() {
  const [screen, setScreen] = useState<Screen>('home');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [course, setCourse] = useState('');
  const [date, setDate] = useState(
    new Date().toLocaleDateString('en-US')
  );
  const [duration, setDuration] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [showPrototype, setShowPrototype] = useState(true);

  useEffect(() => {
    async function loadSessions() {
      try {
        const saved = await AsyncStorage.getItem('studySessions');
        if (saved) {
          setSessions(JSON.parse(saved));
        }
        setReady(true);
      } catch {
        setError('Unable to load saved sessions.');
      }
    }

    loadSessions();
  }, []);

  const totalMinutes = sessions.reduce(
    (total, session) => total + session.duration,
    0
  );

  const progress = Math.min(totalMinutes / 1200, 1);

  async function saveSession() {
    const minutes = Number(duration);

    if (!course.trim() || !date.trim() ||
        !Number.isFinite(minutes) || minutes <= 0) {
      setError('Enter a course, date, and valid study duration.');
      return;
    }

    if (!ready) {
      setError('Saved sessions are not available yet.');
      return;
    }

    const newSession: Session = {
      id: Date.now().toString(),
      course: course.trim(),
      date,
      duration: minutes,
      location,
      notes,
    };

    const updated = [newSession, ...sessions];

    try {
      await AsyncStorage.setItem(
        'studySessions',
        JSON.stringify(updated)
      );

      setSessions(updated);
      setCourse('');
      setDuration('');
      setLocation('');
      setNotes('');
      setError('');
      setScreen('history');
    } catch {
      setError('Unable to save session. Please try again.');
    }
  }

  function navigate(next: Screen) {
    setError('');
    setScreen(next);
  }

  function button(
    label: string,
    action: () => void,
    gold = false
  ) {
    return (
      <TouchableOpacity
        style={[styles.button, gold && styles.goldButton]}
        onPress={action}
        accessibilityRole="button"
      >
        <Text style={[
          styles.buttonText,
          gold && styles.goldText
        ]}>
          {label}
        </Text>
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
        <Text style={styles.university}>
          ALBANY STATE UNIVERSITY
        </Text>
        <Text style={styles.title}>
          Study Habit Tracker
        </Text>
        <Text style={styles.subtitle}>
          Golden Rams Study Smart
        </Text>
      </View>

      {screen === 'home' && (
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

            <Text style={styles.total}>
              {totalMinutes} minutes
            </Text>

            <Text style={styles.description}>
              {sessions.length} study session(s) completed
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.heading}>
              Overall Goal Progress
            </Text>

            <Text style={styles.description}>
              {Number((totalMinutes / 60).toFixed(1))} / 20 hours
            </Text>

            <View style={styles.progressTrack}>
              <View style={[
                styles.progressFill,
                { width: `${progress * 100}%` }
              ]} />
            </View>

            <Text style={styles.label}>
              {Math.round(progress * 100)}% Complete
            </Text>
          </View>

          {button('Log Study Session', () => navigate('log'))}
          {button('Study History', () => navigate('history'), true)}
        </>
      )}

      {screen === 'log' && (
        <>
          <Text style={styles.heading}>
            Log Study Session
          </Text>

          <Text style={styles.label}>Course</Text>
          <TextInput
            style={styles.input}
            placeholder="Example: Software Engineering"
            placeholderTextColor="#777777"
            value={course}
            onChangeText={setCourse}
          />

          <Text style={styles.label}>Study Date</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="MM/DD/YYYY"
          />

          <Text style={styles.label}>
            Study Duration (minutes)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Example: 60"
            placeholderTextColor="#777777"
            keyboardType="numeric"
            value={duration}
            onChangeText={setDuration}
          />

          <Text style={styles.label}>Study Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Example: ASU Library"
            placeholderTextColor="#777777"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Notes (Optional)</Text>
          <TextInput
            style={[styles.input, { minHeight: 90 }]}
            placeholder="What did you study?"
            placeholderTextColor="#777777"
            value={notes}
            onChangeText={setNotes}
            multiline
          />

          {button('Save Session', saveSession, true)}
          {button('Back to Dashboard', () => navigate('home'))}
        </>
      )}

      {screen === 'history' && (
        <>
          <Text style={styles.heading}>Study History</Text>

          {sessions.length === 0 && (
            <View style={styles.card}>
              <Text style={styles.description}>
                No study sessions recorded yet.
              </Text>
            </View>
          )}

          {sessions.map(session => (
            <View key={session.id} style={styles.card}>
              <Text style={styles.course}>
                {session.course}
              </Text>

              <Text style={styles.description}>
                Date: {session.date}
              </Text>

              <Text style={styles.duration}>
                {session.duration} minutes
              </Text>

              {!!session.location && (
                <Text style={styles.description}>
                  Location: {session.location}
                </Text>
              )}

              {!!session.notes && (
                <Text style={styles.description}>
                  {session.notes}
                </Text>
              )}
            </View>
          ))}

          <View style={styles.card}>
            <Text style={styles.label}>
              Total Study Time
            </Text>
            <Text style={styles.total}>
              {totalMinutes} minutes
            </Text>
          </View>

          {button('Log Another Session', () => navigate('log'), true)}
          {button('Back to Dashboard', () => navigate('home'))}
        </>
      )}

      {!!error && (
        <Text style={styles.error}>{error}</Text>
      )}

      <View style={styles.prototypeCard}>
        <TouchableOpacity
          onPress={() => setShowPrototype(!showPrototype)}
        >
          <Text style={styles.heading}>
            {showPrototype ? 'Hide' : 'View'} Original Prototype
          </Text>
        </TouchableOpacity>

        {showPrototype && (
          <>
            <Text style={styles.description}>
              Original Project 2 Design
            </Text>

            <Image
              source={prototypes[screen]}
              style={styles.prototypeImage}
              resizeMode="contain"
              accessibilityLabel="Original Project 2 screen design"
            />
          </>
        )}
      </View>

      <View style={styles.navigation}>
        {button('Home', () => navigate('home'))}
        {button('Log Study', () => navigate('log'), true)}
        {button('History', () => navigate('history'))}
      </View>

      <Text style={styles.footer}>
        Developed by Jayla Menefee | Group 5
      </Text>

      <Text style={styles.footer}>
        CSCI 4221 - Software Engineering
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
    paddingTop: 40,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  header: {
    backgroundColor: '#0033A0',
    padding: 25,
    borderRadius: 16,
    borderBottomWidth: 5,
    borderBottomColor: '#FFCC00',
    marginBottom: 25,
  },
  university: {
    color: '#FFCC00',
    fontSize: 13,
    fontWeight: 'bold',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 8,
  },
  heading: {
    color: '#0033A0',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    color: '#555555',
    fontSize: 14,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#FFCC00',
    marginBottom: 18,
  },
  label: {
    color: '#444444',
    fontSize: 15,
    marginBottom: 8,
  },
  total: {
    color: '#0033A0',
    fontSize: 30,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  progressTrack: {
    height: 14,
    borderRadius: 10,
    backgroundColor: '#E4E4E4',
    overflow: 'hidden',
    marginVertical: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFCC00',
    borderRadius: 10,
  },
  button: {
    backgroundColor: '#0033A0',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  goldButton: {
    backgroundColor: '#FFCC00',
  },
  goldText: {
    color: '#0033A0',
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
  course: {
    color: '#0033A0',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  duration: {
    color: '#0033A0',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  error: {
    color: '#B00020',
    marginBottom: 15,
  },
  prototypeCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  prototypeImage: {
    width: '100%',
    height: 600,
  },
  navigation: {
    marginTop: 10,
  },
  footer: {
    color: '#666666',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 8,
  },
});
