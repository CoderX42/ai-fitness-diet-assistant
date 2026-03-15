import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const RecipeScreen = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部' },
    { id: 'breakfast', name: '早餐' },
    { id: 'lunch', name: '午餐' },
    { id: 'dinner', name: '晚餐' },
    { id: 'snack', name: '加餐' },
  ];

  const recipes = [
    {
      id: 1,
      name: '鸡胸肉沙拉',
      category: 'lunch',
      calories: 350,
      protein: 35,
      time: 15,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: '燕麦蛋白奶昔',
      category: 'breakfast',
      calories: 280,
      protein: 25,
      time: 5,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 3,
      name: '三文鱼配蔬菜',
      category: 'dinner',
      calories: 420,
      protein: 40,
      time: 25,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const filteredRecipes = activeCategory === 'all' 
    ? recipes 
    : recipes.filter(r => r.category === activeCategory);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>健康食谱</Text>
      </View>

      {/* 搜索栏 */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="magnify" size={22} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="搜索食谱..."
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {/* 分类标签 */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryTab,
              activeCategory === category.id && styles.categoryTabActive,
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <Text
              style={[
                styles.categoryTabText,
                activeCategory === category.id && styles.categoryTabTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 食谱列表 */}
      <ScrollView style={styles.recipeList} showsVerticalScrollIndicator={false}>
        {filteredRecipes.map((recipe) => (
          <TouchableOpacity key={recipe.id} style={styles.recipeCard}>
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeName}>{recipe.name}</Text>
              <View style={styles.recipeMeta}>
                <View style={styles.metaItem}>
                  <Icon name="fire" size={16} color="#ff4d4f" />
                  <Text style={styles.metaText}>{recipe.calories} kcal</Text>
                </View>
                <View style={styles.metaItem}>
                  <Icon name="food-steak" size={16} color="#52c41a" />
                  <Text style={styles.metaText}>{recipe.protein}g 蛋白质</Text>
                </View>
                <View style={styles.metaItem}>
                  <Icon name="clock-outline" size={16} color="#faad14" />
                  <Text style={styles.metaText}>{recipe.time}分钟</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* AI生成按钮 */}
      <TouchableOpacity style={styles.aiButton}>
        <Icon name="robot" size={24} color="#fff" />
        <Text style={styles.aiButtonText}>AI生成食谱</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: '#333',
  },
  categoryContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
  },
  categoryContent: {
    paddingHorizontal: 15,
    gap: 10,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 8,
  },
  categoryTabActive: {
    backgroundColor: '#1890ff',
  },
  categoryTabText: {
    fontSize: 14,
    color: '#666',
  },
  categoryTabTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  recipeList: {
    flex: 1,
    padding: 15,
  },
  recipeCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  recipeImage: {
    width: 120,
    height: 120,
  },
  recipeInfo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  recipeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  recipeMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#666',
  },
  aiButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#722ed1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#722ed1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  aiButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default RecipeScreen;
