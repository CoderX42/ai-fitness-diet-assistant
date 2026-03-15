import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileScreen: React.FC = () => {
  const userInfo = {
    nickname: '健身达人',
    email: 'user@example.com',
    phone: '138****8001',
    gender: '男',
    age: 25,
    height: 175,
    weight: 72.5,
    bodyFat: 18.5,
    muscle: 58.2,
    bmi: 23.7,
  };

  const stats = {
    totalWorkouts: 156,
    totalDuration: 4680,
    totalCalories: 125000,
    streakDays: 15,
  };

  const menuItems = [
    { id: 'bodyData', icon: 'body', title: '身体数据', subtitle: '记录体重、体脂等指标' },
    { id: 'workoutRecords', icon: 'fitness', title: '训练记录', subtitle: '查看历史训练' },
    { id: 'dietRecords', icon: 'restaurant', title: '饮食记录', subtitle: '查看历史饮食' },
    { id: 'shoppingList', icon: 'cart', title: '采购清单', subtitle: '管理食材采购' },
    { id: 'aiSettings', icon: 'sparkles', title: 'AI设置', subtitle: '配置AI模型' },
    { id: 'notifications', icon: 'notifications', title: '消息通知', subtitle: '管理通知设置' },
    { id: 'settings', icon: 'settings', title: '系统设置', subtitle: '通用设置' },
    { id: 'help', icon: 'help-circle', title: '帮助与反馈', subtitle: '获取帮助' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.header}>
          <View style={styles.profileInfo}>
            <Image
              source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1' }}
              style={styles.avatar}
            />
            <View style={styles.userText}>
              <Text style={styles.userName}>{userInfo.nickname}</Text>
              <Text style={styles.userEmail}>{userInfo.email}</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Icon name="create-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalWorkouts}</Text>
              <Text style={styles.statLabel}>训练次数</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{Math.floor(stats.totalDuration / 60)}h</Text>
              <Text style={styles.statLabel}>训练时长</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.streakDays}</Text>
              <Text style={styles.statLabel}>连续天数</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Body Data Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>身体数据</Text>
              <TouchableOpacity>
                <Text style={styles.viewAll}>查看全部</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bodyDataGrid}>
              <View style={styles.bodyDataItem}>
                <Text style={styles.bodyDataValue}>{userInfo.weight}</Text>
                <Text style={styles.bodyDataUnit}>kg</Text>
                <Text style={styles.bodyDataLabel}>体重</Text>
              </View>
              <View style={styles.bodyDataItem}>
                <Text style={styles.bodyDataValue}>{userInfo.height}</Text>
                <Text style={styles.bodyDataUnit}>cm</Text>
                <Text style={styles.bodyDataLabel}>身高</Text>
              </View>
              <View style={styles.bodyDataItem}>
                <Text style={styles.bodyDataValue}>{userInfo.bmi}</Text>
                <Text style={styles.bodyDataUnit}></Text>
                <Text style={styles.bodyDataLabel}>BMI</Text>
              </View>
              <View style={styles.bodyDataItem}>
                <Text style={styles.bodyDataValue}>{userInfo.bodyFat}</Text>
                <Text style={styles.bodyDataUnit}>%</Text>
                <Text style={styles.bodyDataLabel}>体脂率</Text>
              </View>
            </View>
          </View>

          {/* Menu List */}
          <View style={styles.card}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={item.id} style={[styles.menuItem, index === menuItems.length - 1 && styles.menuItemLast]}>
                <View style={styles.menuIconContainer}>
                  <Icon name={item.icon} size={22} color="#3b82f6" />
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Icon name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>退出登录</Text>
          </TouchableOpacity>

          {/* Version */}
          <Text style={styles.versionText}>版本 1.0.0</Text>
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
    paddingTop: 10,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  userText: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  editButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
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
  bodyDataGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bodyDataItem: {
    alignItems: 'center',
    flex: 1,
  },
  bodyDataValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
  },
  bodyDataUnit: {
    fontSize: 12,
    color: '#9ca3af',
  },
  bodyDataLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#9ca3af',
    marginTop: 2,
  },
  logoutButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ef4444',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 20,
  },
});

export default ProfileScreen;
