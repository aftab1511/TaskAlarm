import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AlarmListScreen from './screens/AlarmListScreen';
import AddAlarmScreen from './screens/AddAlarmScreen';
import AlarmRingingScreen from './screens/AlarmRingingScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AlarmList" component={AlarmListScreen} />
        <Stack.Screen name="AddAlarm" component={AddAlarmScreen} />
        <Stack.Screen name="AlarmRinging" component={AlarmRingingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}