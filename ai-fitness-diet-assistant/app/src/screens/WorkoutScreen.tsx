import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const WorkoutScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('1月15日');
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const calendarDays = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    hasWorkout: [1, 3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26, 29, 31].includes(i + 1),
    isToday: i + 1 === 15,
  }));

  const todayWorkout = {
    name: '胸部与三头肌训练',
    description: '专注于胸部肌肉和三头肌的力量训练',
    difficulty: '中级',
    exercises: 6,
    duration: 45,
  };

  const myPlans = [
    { id: 1, name: '增肌计划 - 中级', duration: 8, daysPerWeek: 4, status: 'active' },
    { id: 2, name: '减脂计划 - HIIT', duration: 6, daysPerWeek: 5, status: 'paused' },
  ];

  const categories = [
    { id: 'chest', name: '胸部', icon: '💪', count: 12 },
    { id: 'back', name: '背部', icon: '🏋️', count: 15 },
    { id: 'legs', name: '腿部', icon: '🦵', count: 18 },
    { id: 'shoulders', name: '肩部', icon: '🤷', count: 10 },
    { id: 'arms', name: '手臂', icon: '💪', count: 14 },
    { id: 'core', name: '核心', icon: '🎯', count: 16 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>训练</Text>
        </View>

        <View style={styles.content}>
          {/* Calendar */}
          <View style={styles.card}>
            <View style={styles.calendarHeader}>
              <Text style={styles.cardTitle}>训练日历</Text>
              <Text style={styles.monthText}>2024年1月</Text>
            </View>
            <View style={styles.weekDaysRow}>
              {weekDays.map((day) => (
                <Text key={day} style={styles.weekDayText}>{day}</Text>
              ))}
            </View>
            <View style={styles.daysGrid}>
              {calendarDays.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dayCell,
                    item.isToday && styles.dayCellToday,
                    item.hasWorkout && !item.isToday && styles.dayCellHasWorkout,
                  ]}
                >
                  <Text style={[styles.dayText, item.isToday && styles.dayTextToday]}>
                    {item.day}
                  </Text>
                  {item.hasWorkout && (
                    <View style={[styles.workoutDot, item.isToday && styles.workoutDotToday]} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Today's Workout */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{selectedDate} 训练</Text>
              <View style={styles.difficultyBadge}>
                <Text style={styles.difficultyText}>{todayWorkout.difficulty}</Text>
              </View>
            </View>
            <View style={styles.workoutContent}>
              <LinearGradient colors={['#60a5fa', '#a78bfa']} style={styles.workoutIcon}>
                <Text style={styles.workoutEmoji}>💪</Text>
              </LinearGradient>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>{todayWorkout.name}</Text>
                <Text style={styles.workoutDesc}>{todayWorkout.description}</Text>
                <View style={styles.workoutMeta}>
                  <Text style={styles.workoutMetaText}>{todayWorkout.exercises} 个动作</Text>
                  <Text style={styles.workoutMetaText}>{todayWorkout.duration} 分钟</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>开始训练</Text>
            </TouchableOpacity>
          </View>

          {/* My Plans */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>我的训练计划</Text>
              <TouchableOpacity>
                <Text style={styles.viewAll}>查看全部</Text>
              </TouchableOpacity>
            </View>
            {myPlans.map((plan) => (
              <TouchableOpacity key={plan.id} style={styles.planItem}>
                <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.planIcon}>
                  <Text style={styles.planEmoji}>💪</Text>
                </LinearGradient>
                <View style={styles.planInfo}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planMeta}>{plan.duration}周 · {plan.daysPerWeek}天/周</Text>
                </View>
                <View style={[styles.statusBadge, plan.status === 'active' ? styles.statusActive : styles.statusPaused]}>
                  <Text style={[styles.statusText, plan.status === 'active' ? styles.statusTextActive : styles.statusTextPaused]}>
                    {plan.status === 'active' ? '进行中' : '已暂停'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Categories */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>训练动作库</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoriesRow}>
                {categories.map((cat) => (
                  <TouchableOpacity key={cat.id} style={styles.categoryCard}>
                    <Text style={styles.categoryEmoji}>{cat.icon}</Text>
                    <Text style={styles.categoryName}>{cat.name}</Text>
                    <Text style={styles.categoryCount}>{cat.count}个动作</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  viewAll: {
    fontSize: 14,
    color: '#3b82f6',
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthText: {
    fontSize: 14,
    color: '#6b7280',
  },
  weekDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  weekDayText: {
    fontSize: 12,
    color: '#9ca3af',
    width: 36,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  dayCell: {
    width: 36,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    margin: 2,
  },
  dayCellToday: {
    backgroundColor: '#3b82f6',
  },
  dayCellHasWorkout: {
    backgroundColor: '#dbeafe',
  },
  dayText: {
    fontSize: 14,
    color: '#4b5563',
  },
  dayTextToday: {
    color: '#fff',
    fontWeight: '600',
  },
  workoutDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3b82f6',
    marginTop: 2,
  },
  workoutDotToday: {
    backgroundColor: '#fff',
  },
  difficultyBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '500',
  },
  workoutContent: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  workoutIcon: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  workoutEmoji: {
    fontSize: 36,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  workoutDesc: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 8,
  },
  workoutMeta: {
    flexDirection: 'row',
  },
  workoutMetaText: {
    fontSize: 12,
    color: '#9ca3af',
    marginRight: 12,
  },
  startButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  planItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  planIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  planEmoji: {
    fontSize: 24,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  planMeta: {
    fontSize: 13,
    color: '#9ca3af',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusActive: {
    backgroundColor: '#d1fae5',
  },
  statusPaused: {
    backgroundColor: '#fef3c7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#065f46',
  },
  statusTextPaused: {
    color: '#92400e',
  },
  categoriesRow: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  categoryCard: {
    width: 90,
    padding: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    marginRight: 12,
    alignItems: 'center',
  },
  categoryEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 12,
    color: '#9ca3af',
  },
});

export default WorkoutScreen;
