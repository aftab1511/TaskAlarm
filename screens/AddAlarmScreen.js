import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function AddAlarmScreen({ navigation }) {
  const [time, setTime] = useState('06:30 AM');
  const [label, setLabel] = useState('Morning Study');
  const [selectedTask, setSelectedTask] = useState('Tap Counter');
  const [taskValue, setTaskValue] = useState('200');

  const taskOptions = ['Tap Counter', 'Math Challenge', 'Voice Echo'];

  const handleSave = () => {
    Alert.alert(
      'Alarm Preview (Static)',
      `Time: ${time}\nLabel: ${label}\nTask: ${selectedTask} (${taskValue})`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>New Task Alarm</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Time Input */}
      <Text style={styles.label}>Alarm Time</Text>
      <TextInput
        style={styles.input}
        value={time}
        onChangeText={setTime}
        placeholder="e.g. 06:00 AM"
        placeholderTextColor="#777"
      />

      {/* Label Input */}
      <Text style={styles.label}>Alarm Label</Text>
      <TextInput
        style={styles.input}
        value={label}
        onChangeText={setLabel}
        placeholder="e.g. Wake up for class"
        placeholderTextColor="#777"
      />

      {/* Task Type Selection */}
      <Text style={styles.label}>Select Dismissal Task</Text>
      <View style={styles.taskRow}>
        {taskOptions.map((task) => (
          <TouchableOpacity
            key={task}
            style={[styles.taskBox, selectedTask === task && styles.selectedTaskBox]}
            onPress={() => setSelectedTask(task)}
          >
            <Text style={styles.taskText}>{task}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task Target Input */}
      <Text style={styles.label}>
        {selectedTask === 'Tap Counter'
          ? 'Number of Taps Required'
          : selectedTask === 'Math Challenge'
          ? 'Number of Math Problems'
          : 'Loudness Level (dB)'}
      </Text>
      <TextInput
        style={styles.input}
        value={taskValue}
        onChangeText={setTaskValue}
        keyboardType="numeric"
      />

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Alarm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 20,
  },
  backText: { color: '#4CAF50', fontSize: 16, fontWeight: 'bold' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF' },
  label: { color: '#BBBBBB', fontSize: 14, marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  taskRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  taskBox: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  selectedTaskBox: { backgroundColor: '#2E7D32', borderColor: '#4CAF50' },
  taskText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold', textAlign: 'center' },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 32,
  },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
}); 