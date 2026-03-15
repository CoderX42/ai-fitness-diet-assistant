import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users as UsersIcon, 
  Dumbbell, 
  Utensils, 
  Brain, 
  Settings,
  Video,
  Trophy,
  Activity,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Bell,
  Search
} from 'lucide-react';

// 导入页面组件
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Exercises from './pages/Exercises';
import WorkoutPlans from './pages/WorkoutPlans';
import Recipes from './pages/Recipes';
import MealPlans from './pages/MealPlans';
import ShoppingLists from './pages/ShoppingLists';
import AISettings from './pages/AISettings';
import Videos from './pages/Videos';
import Challenges from './pages/Challenges';
import Statistics from './pages/Statistics';

type PageType = 'dashboard' | 'users' | 'exercises' | 'workout-plans' | 'recipes' | 
                'meal-plans' | 'shopping-lists' | 'ai-settings' | 'videos' | 'challenges' | 'statistics';

interface NavItem {
  id: PageType;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: '仪表盘', icon: LayoutDashboard },
  { id: 'users', label: '用户管理', icon: UsersIcon },
  { id: 'exercises', label: '动作库', icon: Dumbbell },
  { id: 'workout-plans', label: '训练计划', icon: Activity },
  { id: 'recipes', label: '食谱管理', icon: Utensils },
  { id: 'meal-plans', label: '饮食计划', icon: Utensils },
  { id: 'shopping-lists', label: '采购清单', icon: ShoppingCart },
  { id: 'videos', label: '视频教程', icon: Video },
  { id: 'challenges', label: '挑战管理', icon: Trophy },
  { id: 'ai-settings', label: 'AI设置', icon: Brain },
  { id: 'statistics', label: '数据统计', icon: Activity },
];

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  primaryLight: '#4169E1',
  primaryBg: 'rgba(0,47,167,0.08)',
  primaryShadow: 'rgba(0,47,167,0.2)',
  aiAccent: '#D8FF00',
  bg: '#F5F7FA',
  bgContainer: '#FFFFFF',
  textPrimary: 'rgba(0,0,0,0.88)',
  textSecondary: 'rgba(0,0,0,0.65)',
  textTertiary: 'rgba(0,0,0,0.45)',
  border: '#E8E8E8',
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(3);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <Users />;
      case 'exercises': return <Exercises />;
      case 'workout-plans': return <WorkoutPlans />;
      case 'recipes': return <Recipes />;
      case 'meal-plans': return <MealPlans />;
      case 'shopping-lists': return <ShoppingLists />;
      case 'ai-settings': return <AISettings />;
      case 'videos': return <Videos />;
      case 'challenges': return <Challenges />;
      case 'statistics': return <Statistics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen" style={{ backgroundColor: THEME.bg, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* 侧边栏 */}
      <aside 
        className={`${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 flex flex-col shadow-lg`}
        style={{ backgroundColor: THEME.bgContainer }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b" style={{ borderColor: THEME.border }}>
          {sidebarOpen ? (
            <div className="flex items-center">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: THEME.primary, boxShadow: `0 4px 12px ${THEME.primaryShadow}` }}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="ml-3">
                <span className="font-bold text-lg" style={{ color: THEME.textPrimary }}>AI健身助手</span>
                <span className="block text-xs" style={{ color: THEME.textTertiary }}>管理后台</span>
              </div>
            </div>
          ) : (
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto"
              style={{ backgroundColor: THEME.primary, boxShadow: `0 4px 12px ${THEME.primaryShadow}` }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          )}
        </div>

        {/* 导航 */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center px-4 py-3 mx-2 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'shadow-sm' 
                    : 'hover:bg-gray-50'
                }`}
                style={{
                  backgroundColor: isActive ? THEME.primaryBg : 'transparent',
                  color: isActive ? THEME.primary : THEME.textSecondary,
                }}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="ml-3 font-medium flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* 底部 */}
        <div className="p-4 border-t" style={{ borderColor: THEME.border }}>
          <button 
            className="w-full flex items-center px-4 py-3 rounded-xl transition-colors hover:bg-gray-50"
            style={{ color: THEME.textSecondary }}
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="ml-3 font-medium">系统设置</span>}
          </button>
          <button 
            className="w-full flex items-center px-4 py-3 rounded-xl transition-colors mt-2 hover:bg-red-50"
            style={{ color: '#F5222D' }}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="ml-3 font-medium">退出登录</span>}
          </button>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部栏 */}
        <header 
          className="h-16 flex items-center justify-between px-6 border-b bg-white"
          style={{ borderColor: THEME.border }}
        >
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
            {/* 面包屑 */}
            <nav className="flex items-center text-sm">
              <span style={{ color: THEME.textTertiary }}>首页</span>
              <ChevronRight className="w-4 h-4 mx-2" style={{ color: THEME.textTertiary }} />
              <span style={{ color: THEME.textPrimary, fontWeight: 500 }}>
                {navItems.find(n => n.id === currentPage)?.label}
              </span>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* 搜索 */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: THEME.textTertiary }} />
              <input 
                type="text" 
                placeholder="搜索..."
                className="pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            
            {/* 通知 */}
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" style={{ color: THEME.textSecondary }} />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            {/* 用户信息 */}
            <div className="flex items-center pl-4 border-l" style={{ borderColor: THEME.border }}>
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" 
                alt="Admin" 
                className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-100"
              />
              <div className="ml-3">
                <span className="block text-sm font-medium" style={{ color: THEME.textPrimary }}>管理员</span>
                <span className="block text-xs" style={{ color: THEME.textTertiary }}>admin@example.com</span>
              </div>
            </div>
          </div>
        </header>

        {/* 页面内容 */}
        <main className="flex-1 overflow-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
