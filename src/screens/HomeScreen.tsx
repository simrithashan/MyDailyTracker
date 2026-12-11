import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Platform,
} from 'react-native';
import type { HomeScreenProps } from '../navigation/AppNavigator';
import TaskCard from '../components/TaskCard';
import ProgressPieChart from '../components/PieChart';
import ProfileComponent from '../components/ProfileComponent';
import Calendar from '../components/Calendar';

const progressData = [
  { label: 'Completed', value: 65, color: '#1d4ed8' },
  { label: 'In Progress', value: 25, color: '#60a5fa' },
  { label: 'Remaining', value: 10, color: '#dbeafe' },
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        translucent
        backgroundColor="#fff"
        barStyle="dark-content"
      />

      <View style={styles.mainContainer}>
        <ScrollView contentContainerStyle={styles.container}>
          <ProfileComponent />
          <Calendar />
          <ProgressPieChart data={progressData} />
          <Text style={styles.title}>Daily Task</Text>
          <TaskCard
            title="Morning Workout"
            subtitle="Complete 30 min exercise routine"
            category="Fitness"
            onPress={() =>
            navigation.navigate(  'WebviewScreen')
              // navigation.navigate('Details', { userId: 42 })
            }
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#f5f7fc',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0b1c3b',
  },
   mainContainer: {
      flex: 1,
      backgroundColor: "#fff",
    },
});
