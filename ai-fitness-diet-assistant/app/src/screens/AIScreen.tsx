import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

interface AIModel {
  id: string;
  name: string;
  provider: string;
}

interface AnalysisHistory {
  id: number;
  type: string;
  model: string;
  date: string;
  status: 'applied' | 'pending';
  icon: string;
  color: string;
}

const AIScreen: React.FC = () => {
  const [currentModel, setCurrentModel] = useState<AIModel>({ id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI' });
  const aiModels: AIModel[] = [
    { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI' },
    { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic' },
    { id: 'deepseek', name: 'DeepSeek', provider: 'DeepSeek' },
    { id: 'moonshot', name: 'Moonshot', provider: 'Moonshot' },
  ];

  const analysisHistory: AnalysisHistory[] = [
    { id: 1, type: '身体数据分析', model: 'GPT-4', date: '2024-01-15', status: 'applied', icon: '📊', color: '#3b82f6' },
    { id: 2, type: '饮食计划生成', model: 'Claude 3', date: '2024-01-14', status: 'applied', icon: '🥗', color: '#10b981' },
    { id: 3, type: '训练计划生成', model: 'GPT-4', date: '2024-01-13', status: 'pending', icon: '🏋️', color: '#8b5cf6' },
  ];

  const usageStats = {
    calls: 47,
    responseTime: 1.2,
    successRate: 98.5,
  };

  const switchModel = (model: AIModel) => {
    setCurrentModel(model);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AI 智能中心</Text>
        </View>

        <View style={styles.content}>
          {/* Model Selection */}
          <View style={styles.card}>
            <View style={styles.modelHeader}>
              <View>
                <Text style={styles.modelLabel}>当前AI模型</Text>
                <Text style={styles.modelName}>{currentModel.name}</Text>
              </View>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>在线</Text>
              </View>
            </View>
            <View style={styles.modelGrid}>
              {aiModels.map((model) => (
                <TouchableOpacity
                  key={model.id}
                  style={[
                    styles.modelButton,
                    currentModel.id === model.id && styles.modelButtonActive,
                  ]}
                  onPress={() => switchModel(model)}
                >
                  <Text
                    style={[
                      styles.modelButtonText,
                      currentModel.id === model.id && styles.modelButtonTextActive,
                    ]}
                  >
                    {model.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* AI Features */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>AI 智能分析</Text>
            <View style={styles.featureGrid}>
              <TouchableOpacity style={[styles.featureCard, { backgroundColor: '#dbeafe' }]}>
                <View style={styles.featureIconContainer}>
                  <Text style={styles.featureIcon}>📊</Text>
                </View>
                <Text style={styles.featureTitle}>身体数据分析</Text>
                <Text style={styles.featureDesc}>AI深度分析您的身体数据，提供个性化建议</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.featureCard, { backgroundColor: '#d1fae5' }]}>
                <View style={styles.featureIconContainer}>
                  <Text style={styles.featureIcon}>🥗</Text>
                </View>
                <Text style={styles.featureTitle}>智能饮食计划</Text>
                <Text style={styles.featureDesc}>根据您的目标，AI定制专属饮食方案</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.featureCard, { backgroundColor: '#ede9fe' }]}>
                <View style={styles.featureIconContainer}>
                  <Text style={styles.featureIcon}>🏋️</Text>
                </View>
                <Text style={styles.featureTitle}>科学训练计划</Text>
                <Text style={styles.featureDesc}>AI制定科学训练方案，高效达成目标</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.featureCard, { backgroundColor: '#ffedd5' }]}>
                <View style={styles.featureIconContainer}>
                  <Text style={styles.featureIcon}>👨‍🍳</Text>
                </View>
                <Text style={styles.featureTitle}>菜谱制作教程</Text>
                <Text style={styles.featureDesc}>AI生成详细菜谱做法，轻松做出健康美食</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Analysis History */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>分析历史</Text>
              <TouchableOpacity>
                <Text style={styles.clearText}>清空</Text>
              </TouchableOpacity>
            </View>
            {analysisHistory.map((item) => (
              <View key={item.id} style={styles.historyItem}>
                <View style={[styles.historyIcon, { backgroundColor: `${item.color}20` }]}>
                  <Text style={styles.historyEmoji}>{item.icon}</Text>
                </View>
                <View style={styles.historyInfo}>
                  <Text style={styles.historyType}>{item.type}</Text>
                  <Text style={styles.historyMeta}>
                    {item.model} · {item.date}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: item.status === 'applied' ? '#d1fae5' : '#fef3c7' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      { color: item.status === 'applied' ? '#065f46' : '#92400e' },
                    ]}
                  >
                    {item.status === 'applied' ? '已应用' : '待查看'}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Usage Stats */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>本月使用统计</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{usageStats.calls}</Text>
                <Text style={styles.statLabel}>调用次数</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{usageStats.responseTime}s</Text>
                <Text style={styles.statLabel}>平均响应</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{usageStats.successRate}%</Text>
                <Text style={styles.statLabel}>成功率</Text>
              </View>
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
  modelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modelLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  modelName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#10b981',
    fontWeight: '500',
  },
  modelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  modelButton: {
    flex: 1,
    minWidth: 70,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    margin: 4,
    alignItems: 'center',
  },
  modelButtonActive: {
    backgroundColor: '#3b82f6',
  },
  modelButtonText: {
    fontSize: 14,
    color: '#4b5563',
    fontWeight: '500',
  },
  modelButtonTextActive: {
    color: '#fff',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  clearText: {
    fontSize: 14,
    color: '#3b82f6',
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  featureCard: {
    width: (width - 64) / 2,
    padding: 16,
    borderRadius: 16,
    margin: 6,
  },
  featureIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#fff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 18,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  historyIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyEmoji: {
    fontSize: 22,
  },
  historyInfo: {
    flex: 1,
  },
  historyType: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  historyMeta: {
    fontSize: 13,
    color: '#9ca3af',
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
});

export default AIScreen;
