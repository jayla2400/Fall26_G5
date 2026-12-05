import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet
} from 'react-native';

type Session = {
  course: string;
  date: string;
  duration: number;
  notes: string;
};

export default function HomeScreen() {
  const [screen, setScreen] = useState('home');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [course, setCourse] = useState('');
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const total = sessions.reduce(
    (sum, session) => sum + session.duration, 0
  );

  function saveSession() {
    if (!course.trim() || !date.trim() ||
        !Number.isFinite(Number(duration)) ||
        Number(duration) <= 0) {
      setError('Please enter a course, date, and valid duration.');
      return;
    }

    setSessions([
      { course, date, duration: Number(duration), notes },
      ...sessions
    ]);

    setCourse('');
    setDate('');
    setDuration('');
    setNotes('');
    setError('');
    setScreen('history');
  }

  function button(title: string, action: () => void) {
    return (
      <TouchableOpacity style={styles.button} onPress={action}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.content}>

      <View style={styles.header}>
        <Text style={styles.school}>ALBANY STATE UNIVERSITY</Text>
        <Text style={styles.title}>Study Habit Tracker</Text>
        <Text style={styles.subtitle}>Golden Rams Study Smart</Text>
      </View>

      {screen === 'home' && (
        <>
          <Text style={styles.heading}>Welcome, Golden Ram!</Text>
          <Text style={styles.description}>
            Stay focused and track your academic progress.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Total Study Time</Text>
            <Text style={styles.number}>{total} minutes</Text>
            <Text style={styles.label}>
              {sessions.length} study sessions completed
            </Text>
          </View>

          {button('Log Study Session', () => setScreen('log'))}
          {button('Study History', () => setScreen('history'))}
        </>
      )}

      {screen === 'log' && (
        <>
          <Text style={styles.heading}>Log Study Session</Text>

          <Text style={styles.label}>Course Name</Text>
          <TextInput style={styles.input}
            placeholder="Computer Science"
            value={course} onChangeText={setCourse} />

          <Text style={styles.label}>Study Date</Text>
          <TextInput style={styles.input}
            placeholder="MM/DD/YYYY"
            value={date} onChangeText={setDate} />

          <Text style={styles.label}>Duration (minutes)</Text>
          <TextInput style={styles.input}
            placeholder="60" keyboardType="numeric"
            value={duration} onChangeText={setDuration} />

          <Text style={styles.label}>Notes</Text>
          <TextInput style={styles.input}
            placeholder="What did you study?"
            multiline value={notes} onChangeText={setNotes} />

          <Text style={styles.error}>{error}</Text>

          {button('Save Study Session', saveSession)}
          {button('Back to Dashboard', () => setScreen('home'))}
        </>
      )}

      {screen === 'history' && (
        <>
          <Text style={styles.heading}>Study History</Text>

          {sessions.length === 0 && (
            <Text style={styles.description}>
              No study sessions recorded yet.
            </Text>
          )}

          {sessions.map((session, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.heading}>{session.course}</Text>
              <Text style={styles.label}>{session.date}</Text>
              <Text style={styles.label}>
                {session.duration} minutes
              </Text>
              <Text style={styles.label}>{session.notes}</Text>
            </View>
          ))}

          {button('Log Another Session', () => setScreen('log'))}
          {button('Back to Dashboard', () => setScreen('home'))}
        </>
      )}

      <Text style={styles.footer}>
        Developed by Jayla Menefee | Group 5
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
  error: {
    color: '#B00020',
    marginBottom: 10,
  },
  footer: {
    color: '#666666',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 12,
  },
});
