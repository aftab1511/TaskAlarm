import React, { useState } from 'react';
import { View, Text, FlatList, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { STATIC_ALARMS } from '../data/alarmsData';

export default function AlarmListScreen({ navigation }) {
  const [alarms, setAlarms] = useState(STATIC_ALARMS);

  const toggleAlarm = (id) => {
    const updatedList = alarms.map((item) => {
      if (item.id === id) {
        return { ...item, isActive: !item.isActive };
      }
      return item;
    });
    setAlarms(updatedList);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, !item.isActive && styles.cardOff]}>
      <View style={styles.row}>
        <Text style={styles.timeText}>{item.time}</Text>
        <Switch
          value={item.isActive}
          onValueChange={() => toggleAlarm(item.id)}
          trackColor={{ false: '#555', true: '#4CAF50' }}
        />
      </View>

      <Text style={styles.labelText}>{item.label}</Text>

      <View style={styles.row}>
        <Text style={styles.daysText}>{item.days}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.taskType} ({item.taskCount})
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TaskAlarm</Text>
        <TouchableOpacity
          style={styles.testButton}
          onPress={() => navigation.navigate('AlarmRinging', { alarm: alarms[0] })}
        >
          <Text style={styles.testButtonText}>Test Ring</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={alarms}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 90 }}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddAlarm')}
      >
        <Text style={styles.addButtonText}>+ Add Alarm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' },
  testButton: {
    backgroundColor: '#E53935',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  testButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  card: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  cardOff: { opacity: 0.5, borderLeftColor: '#666666' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeText: { fontSize: 30, fontWeight: 'bold', color: '#FFFFFF' },
  labelText: { fontSize: 15, color: '#CCCCCC', marginVertical: 6 },
  daysText: { fontSize: 12, color: '#999999' },
  badge: { backgroundColor: '#263238', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  badgeText: { color: '#4FC3F7', fontSize: 12, fontWeight: 'bold' },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 30,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});