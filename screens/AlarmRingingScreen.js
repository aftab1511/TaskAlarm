import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function AlarmRingingScreen({ route, navigation }) {
  const alarm = route.params?.alarm || { time: '06:00 AM', label: 'Wake Up!' };
  const [tapsLeft, setTapsLeft] = useState(15);

  const handleTap = () => {
    if (tapsLeft > 1) {
      setTapsLeft(tapsLeft - 1);
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.ringingTag}>ALARM RINGING</Text>
      <Text style={styles.timeText}>{alarm.time}</Text>
      <Text style={styles.labelText}>{alarm.label}</Text>

      <View style={styles.taskBox}>
        <Text style={styles.taskInstruction}>Complete Task to Dismiss:</Text>
        <Text style={styles.counterText}>{tapsLeft}</Text>
        <Text style={styles.subText}>taps remaining</Text>
      </View>

      <TouchableOpacity style={styles.tapButton} onPress={handleTap} activeOpacity={0.7}>
        <Text style={styles.tapButtonText}>TAP HERE!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B71C1C',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  ringingTag: { color: '#FFCDD2', fontSize: 14, fontWeight: 'bold', letterSpacing: 2 },
  timeText: { fontSize: 54, fontWeight: 'bold', color: '#FFFFFF', marginTop: 10 },
  labelText: { fontSize: 18, color: '#FFEBEE', marginBottom: 40 },
  taskBox: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    width: '90%',
    marginBottom: 40,
  },
  taskInstruction: { color: '#FFF', fontSize: 16, marginBottom: 10 },
  counterText: { fontSize: 64, fontWeight: 'bold', color: '#FFEB3B' },
  subText: { color: '#FFCDD2', fontSize: 14 },
  tapButton: {
    backgroundColor: '#FFFFFF',
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  tapButtonText: { color: '#B71C1C', fontSize: 22, fontWeight: 'bold' },
});