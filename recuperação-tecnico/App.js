import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddTaskScreen from './screens/AddTaskScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#7f5af0' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '✨ Minhas Tarefas' }} />
        <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: '➕ Nova Tarefa' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import TaskDetailScreen from './screens/TaskDetailScreen';

<Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detalhes da Tarefa' }} />
