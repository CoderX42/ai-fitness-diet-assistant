import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const DietScreen: React.FC = () => {
  const nutritionData = {
    calories: { current: 1850, target: 2200 },
    protein: { current: 125, target: 150 },
    carbs: { current: 180, target: 220 },
    fat: { current: 55, target: 70 },
  };

  const meals = [
    { id: 1, name: '早餐', time: '07:30', food: '燕麦蛋白奶昔 + 全麦面包', calories: 450, icon: '☕', color: '#f59e0b' },
    { id: 2, name: '午餐', time: '12:00', food: '鸡胸肉沙拉 + 糙米饭', calories: 680, icon: '🍱', color: '#10b981' },
    { id: 3, name: '加餐', time: '15:30', food: '希腊酸奶 + 坚果', calories: 200, icon: '🥜', color: '#8b5cf6' },
    { id: 4, name: '晚餐', time: '18:30', food: '三文鱼配蔬菜', calories: 520, icon: '🥗', color: '#3b82f6' },
  ];

  const recipes = [
    { id: 1, name: '鸡胸肉沙拉', calories: 450, protein: 45, time: 20, tag: '高蛋白' },
    { id: 2, name: '燕麦蛋白奶昔', calories: 350, protein: 30, time: 5, tag: '快手' },
    { id: 3, name: '三文鱼配蔬菜', calories: 520, protein: 40, time: 30, tag: '低脂' },
    { id: 4, name: '蛋白煎蛋卷', calories: 280, protein: 25, time: 15, tag: '低碳水' },
  ];

  const getProgressColor = (current: number, target: number) => {
    const ratio = current / target;
    if (ratio < 0.5) return '#3b82f6';
    if (ratio < 0.8) return '#10b981';
    if (ratio <= 1) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>饮食</Text>
        </View>

        <View style={styles.content}>
          {/* Nutrition Overview */}
          <View style={styles.card}>
            <View style={styles.nutritionHeader}>
              <View>
                <Text style={styles.cardTitle}>今日营养</Text>
                <Text style={styles.caloriesText}>
                  <Text style={styles.caloriesValue}>{nutritionData.calories.current}</Text>
                  <Text style={styles.caloriesUnit}> / {nutritionData.calories.target} kcal</Text>
                </Text>
              </View>
              <View style={styles.caloriesCircle}>
                <Text style={styles.caloriesPercent}>
                  {Math.round((nutritionData.calories.current / nutritionData.calories.target) * 100)}%
                </Text>
              </View>
            </View>
            
            <View style={styles.macroGrid}>
              <View style={styles.macroItem}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroLabel}>蛋白质</Text>
                  <Text style={styles.macroValue}>{nutritionData.protein.current}g</Text>
                </View>
                <View style={styles.macroBar}>
                  <View 
                    style={[
                      styles.macroFill, 
                      { 
                        width: `${Math.min((nutritionData.protein.current / nutritionData.protein.target) * 100, 100)}%`,
                        backgroundColor: getProgressColor(nutritionData.protein.current, nutritionData.protein.target)
                      }
                    ]} 
                  />
                </View>
              </View>
              <View style={styles.macroItem}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroLabel}>碳水</Text>
                  <Text style={styles.macroValue}>{nutritionData.carbs.current}g</Text>
                </View>
                <View style={styles.macroBar}>
                  <View 
                    style={[
                      styles.macroFill, 
                      { 
                        width: `${Math.min((nutritionData.carbs.current / nutritionData.carbs.target) * 100, 100)}%`,
                        backgroundColor: getProgressColor(nutritionData.carbs.current, nutritionData.carbs.target)
                      }
                    ]} 
                  />
                </View>
              </View>
              <View style={styles.macroItem}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroLabel}>脂肪</Text>
                  <Text style={styles.macroValue}>{nutritionData.fat.current}g</Text>
                </View>
                <View style={styles.macroBar}>
                  <View 
                    style={[
                      styles.macroFill, 
                      { 
                        width: `${Math.min((nutritionData.fat.current / nutritionData.fat.target) * 100, 100)}%`,
                        backgroundColor: getProgressColor(nutritionData.fat.current, nutritionData.fat.target)
                      }
                    ]} 
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Today's Meals */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>今日餐食</Text>
              <TouchableOpacity>
                <Text style={styles.addButton}>+ 记录</Text>
              </TouchableOpacity>
            </View>
            {meals.map((meal) => (
              <View key={meal.id} style={[styles.mealItem, { backgroundColor: `${meal.color}10` }]}>
                <View style={[styles.mealIcon, { backgroundColor: `${meal.color}25` }]}>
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

          {/* Recipe Recommendations */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>推荐食谱</Text>
              <TouchableOpacity>
                <Text style={styles.viewAll}>查看全部</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.recipesRow}>
                {recipes.map((recipe) => (
                  <TouchableOpacity key={recipe.id} style={styles.recipeCard}>
                    <LinearGradient colors={['#ffedd5', '#fed7aa']} style={styles.recipeImage}>
                      <Text style={styles.recipeEmoji}>🍽️</Text>
                    </LinearGradient>
                    <View style={styles.recipeTag}>
                      <Text style={styles.recipeTagText}>{recipe.tag}</Text>
                    </View>
                    <Text style={styles.recipeName}>{recipe.name}</Text>
                    <View style={styles.recipeMeta}>
                      <Text style={styles.recipeMetaText}>🔥 {recipe.calories}</Text>
                      <Text style={styles.recipeMetaText}>💪 {recipe.protein}g</Text>
                      <Text style={styles.recipeMetaText}>⏱️ {recipe.time}分</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Quick Actions */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>快捷操作</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionButton}>
                <LinearGradient colors={['#dbeafe', '#bfdbfe']} style={styles.actionIcon}>
                  <Text style={styles.actionEmoji}>🛒</Text>
                </LinearGradient>
                <Text style={styles.actionText}>采购清单</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <LinearGradient colors={['#d1fae5', '#a7f3d0']} style={styles.actionIcon}>
                  <Text style={styles.actionEmoji}>📅</Text>
                </LinearGradient>
                <Text style={styles.actionText}>饮食计划</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <LinearGradient colors={=['#ede9fe', '#ddd6fe']} style={styles.actionIcon}>
                  <Text style={styles.actionEmoji}>🤖</Text>
                </LinearGradient>
                <Text style={styles.actionText}>AI生成</Text>
              </TouchableOpacity>
            </View>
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
  addButton: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  nutritionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  caloriesText: {
    marginTop: 4,
  },
  caloriesValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1f2937',
  },
  caloriesUnit: {
    fontSize: 16,
    color: '#9ca3af',
  },
  caloriesCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  caloriesPercent: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
  },
  macroGrid: {
    gap: 12,
  },
  macroItem: {},
  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  macroLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  macroValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  macroBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  macroFill: {
    height: '100%',
    borderRadius: 4,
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
  recipesRow: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  recipeCard: {
    width: 160,
    marginRight: 12,
  },
  recipeImage: {
    width: 160,
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  recipeEmoji: {
    fontSize: 40,
  },
  recipeTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recipeTagText: {
    fontSize: 11,
    color: '#92400e',
    fontWeight: '500',
  },
  recipeName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 4,
  },
  recipeMeta: {
    flexDirection: 'row',
  },
  recipeMetaText: {
    fontSize: 12,
    color: '#9ca3af',
    marginRight: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionText: {
    fontSize: 14,
    color: '#4b5563',
  },
});

export default DietScreen;
