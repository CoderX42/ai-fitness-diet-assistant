import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

interface UserInfo {
  nickname: string;
  avatar?: string;
}

interface TodayOverview {
  steps: number;
  calories: number;
  duration: number;
  intake: number;
  water: number;
}

interface Meal {
  id: number;
  name: string;
  time: string;
  food: string;
  calories: number;
  icon: string;
  color: string;
}

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState<UserInfo>({ nickname: '健身达人' });
  const [streakDays] = useState(15);
  const [todayOverview] = useState<TodayOverview>({
    steps: 8432,
    calories: 520,
    duration: 45,
    intake: 1850,
    water: 1500,
  });
  const [workoutProgress] = useState(35);
  const todayWorkout = {
    name: '胸部与三头肌训练',
    description: '专注于胸部肌肉和三头肌的力量训练',
    difficulty: '中级',
    exercises: 6,
    duration: 45,
  };
  const todayMeals: Meal[] = [
    { id: 1, name: '早餐', time: '07:30', food: '燕麦蛋白奶昔 + 全麦面包', calories: 450, icon: '☕', color: '#f59e0b' },
    { id: 2, name: '午餐', time: '12:00', food: '鸡胸肉沙拉 + 糙米饭', calories: 680, icon: '🍱', color: '#10b981' },
    { id: 3, name: '加餐', time: '15:30', food: '希腊酸奶 + 坚果', calories: 200, icon: '🥜', color: '#8b5cf6' },
    { id: 4, name: '晚餐', time: '18:30', food: '三文鱼配蔬菜', calories: 520, icon: '🥗', color: '#3b82f6' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.userInfo}>
              <Image
                source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1' }}
                style={styles.avatar}
              />
              <View style={styles.userText}>
                <Text style={styles.userName}>{userInfo.nickname}</Text>
                <Text style={styles.streakText}>坚持运动 {streakDays} 天</Text>
              </View>
            </View>
            <View style={styles.stepsContainer}>
              <Text style={styles.stepsLabel}>今日步数</Text>
              <Text style={styles.stepsValue}>{todayOverview.steps.toLocaleString()}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Today Overview */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>今日概览</Text>
              <Text style={styles.cardSubtitle}>1月15日 周一</Text>
            </View>
            <View style={styles.overviewGrid}>
              <OverviewItem icon="🔥" label="消耗" value={todayOverview.calories} unit="kcal" color="#3b82f6" />
              <OverviewItem icon="⏱️" label="时长" value={todayOverview.duration} unit="分钟" color="#10b981" />
              <OverviewItem icon="🍽️" label="摄入" value={todayOverview.intake} unit="kcal" color="#f59e0b" />
              <OverviewItem icon="💧" label="饮水" value={todayOverview.water} unit="ml" color="#8b5cf6" />
            </View>
          </View>

          {/* Today's Workout */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>今日训练</Text>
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
            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>完成进度</Text>
                <Text style={styles.progressValue}>{workoutProgress}%</Text>
              </View>
              <View style={styles.progressBar}>
                <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={[styles.progressFill, { width: `${workoutProgress}%` }]} />
              </View>
            </View>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>{workoutProgress > 0 ? '继续训练' : '开始训练'}</Text>
            </TouchableOpacity>
          </View>

          {/* Today's Meals */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>今日饮食</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Diet' as never)}>
                <Text style={styles.viewAll}>查看全部</Text>
              </TouchableOpacity>
            </View>
            {todayMeals.map((meal) => (
              <View key={meal.id} style={[styles.mealItem, { backgroundColor: `${meal.color}15` }]}>
                <View style={[styles.mealIcon, { backgroundColor: `${meal.color}30` }]}>
                  <Text style={styles.mealEmoji}>{meal.icon}</Text>
                </View>
                <View style={styles.mealInfo}>
                  <View style={styles.mealHeader}>
                    <Text style={styles.mealName}>{meal.name}</Text>
                    <Text style={styles.mealTime}>{meal.time}</Text>
                  </View>
                  <Text style={styles.mealFood}>{meal.food}</Text>
                </View>
                <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
              </View>
            ))}
          </View>

          {/* AI Features */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>AI 智能推荐</Text>
              <View style={styles.aiBadge}>
                <Text style={styles.aiBadgeText}>GPT-4</Text>
              </View>
            </View>
            <View style={styles.aiGrid}>
              <AIFeatureCard icon="📊" title="身体分析" desc="AI分析身体数据" color="#3b82f6" onPress={() => {}} />
              <AIFeatureCard icon="🥗" title="饮食计划" desc="定制专属食谱" color="#10b981" onPress={() => {}} />
              <AIFeatureCard icon="🏋️" title="训练计划" desc="科学制定方案" color="#8b5cf6" onPress={() => {}} />
              <AIFeatureCard icon="👨‍🍳" title="菜谱教程" desc="AI生成做法" color="#f59e0b" onPress={() => {}} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

interface OverviewItemProps {
  icon: string;
  label: string;
  value: number;
  unit: string;
  color: string;
}

const OverviewItem: React.FC<OverviewItemProps> = ({ icon, label, value, unit, color }) => (
  <View style={styles.overviewItem}>
    <View style={[styles.overviewIcon, { backgroundColor: `${color}15` }]}>
      <Text style={styles.overviewEmoji}>{icon}</Text>
    </View>
    <Text style={styles.overviewLabel}>{label}</Text>
    <Text style={styles.overviewValue}>{value}</Text>
    <Text style={styles.overviewUnit}>{unit}</Text>
  </View>
);

interface AIFeatureCardProps {
  icon: string;
  title: string;
  desc: string;
  color: string;
  onPress: () => void;
}

const AIFeatureCard: React.FC<AIFeatureCardProps> = ({ icon, title, desc, color, onPress }) => (
  <TouchableOpacity style={[styles.aiCard, { backgroundColor: `${color}10` }]} onPress={onPress}>
    <Text style={styles.aiCardIcon}>{icon}</Text>
    <Text style={styles.aiCardTitle}>{title}</Text>
    <Text style={styles.aiCardDesc}>{desc}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  userText: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  streakText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  stepsContainer: {
    alignItems: 'flex-end',
  },
  stepsLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  stepsValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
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
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  viewAll: {
    fontSize: 14,
    color: '#3b82f6',
  },
  overviewGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overviewItem: {
    alignItems: 'center',
    flex: 1,
  },
  overviewIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  overviewEmoji: {
    fontSize: 28,
  },
  overviewLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  overviewValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 2,
  },
  overviewUnit: {
    fontSize: 11,
    color: '#9ca3af',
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
  progressContainer: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  progressValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3b82f6',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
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
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  mealIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mealEmoji: {
    fontSize: 22,
  },
  mealInfo: {
    flex: 1,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  mealName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
  },
  mealTime: {
    fontSize: 13,
    color: '#9ca3af',
  },
  mealFood: {
    fontSize: 13,
    color: '#6b7280',
  },
  mealCalories: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
  },
  aiBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  aiBadgeText: {
    fontSize: 11,
    color: '#1e40af',
  },
  aiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  aiCard: {
    width: (width - 64) / 2,
    padding: 16,
    borderRadius: 16,
    margin: 6,
  },
  aiCardIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  aiCardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  aiCardDesc: {
    fontSize: 12,
    color: '#6b7280',
  },
});

export default HomeScreen;
