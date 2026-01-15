import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import './App.css';
import { 
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  Sun, Moon, Cloud, CloudRain, CloudSnow, Wind,
  Activity, Brain, Heart, Zap, Calendar, Clock,
  Award, Target, Users, BookOpen, Music, Coffee,
  ChevronDown, ChevronUp, ChevronRight, ChevronLeft,
  Settings, Bell, User, TrendingUp, BarChart3,
  Menu, Download, LogOut, Smile, Gamepad2, Bed, Checklist, Trophy
} from 'lucide-react';

function App() {
  const [step, setStep] = useState('onboarding');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [mood, setMood] = useState(null);
  const [aiResponse, setAiResponse] = useState('');
  const [moodHistory, setMoodHistory] = useState(() => {
    const saved = localStorage.getItem('mindshield_moodHistory');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentGame, setCurrentGame] = useState(null);
  const [breathingPhase, setBreathingPhase] = useState('INHALE');
  const [bubbleSize, setBubbleSize] = useState(100);
  const [gameTime, setGameTime] = useState(0);
  const [gratitudeItems, setGratitudeItems] = useState([]);
  const [newGratitude, setNewGratitude] = useState('');

  const [journalEntries, setJournalEntries] = useState([]);
  const [currentJournal, setCurrentJournal] = useState('');
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [isMeditating, setIsMeditating] = useState(false);
  const [ambientSound, setAmbientSound] = useState(null);
  const [sleepData, setSleepData] = useState({
    hours: 7,
    quality: 'Good',
    bedtime: '22:30',
    wakeup: '06:30'
  });
  const [dailyGoals, setDailyGoals] = useState([
    { id: 1, text: 'Drink 8 glasses of water', completed: false },
    { id: 2, text: '30 minutes of exercise', completed: false },
    { id: 3, text: 'Meditate for 10 minutes', completed: false }
  ]);
  const [weatherMood, setWeatherMood] = useState('sunny');
  const [energyLevel, setEnergyLevel] = useState(70);
  const [focusTime, setFocusTime] = useState(0);
  const [breakTime, setBreakTime] = useState(0);
  const [isFocusMode, setIsFocusMode] = useState(false);

  const [badges, setBadges] = useState([]);
  const [streak, setStreak] = useState(0);
  const [achievements, setAchievements] = useState({
    totalLogs: 0,
    gamesPlayed: 0,
    tasksCompleted: 0,
    meditationMinutes: 0,
    journalEntries: 0,
    focusSessions: 0
  });

  const [recommendedTasks, setRecommendedTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  const [analytics, setAnalytics] = useState({
    moodTrend: [],
    weeklyPatterns: [],
    moodDistribution: [],
    productivityTrend: []
  });

  const [predictiveAlert, setPredictiveAlert] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const removeNotification = (id) => setNotifications(prev => prev.filter(n => n.id !== id));
  const markNotificationAsRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const clearAllNotifications = () => setNotifications([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  const intervalRefs = useRef({
    breathingTimer: null,
    phaseInterval: null,
    bubbleInterval: null,
    gratitudeTimer: null,
    meditationTimer: null,
    focusTimer: null,
    breakTimer: null
  });

  const moods = [
    { 
      emoji: '😊', 
      label: 'Excellent', 
      value: 9, 
      color: '#4CAF50',
      description: 'Feeling fantastic, energetic, and positive'
    },
    { 
      emoji: '🙂', 
      label: 'Good', 
      value: 7, 
      color: '#8BC34A',
      description: 'Feeling good and content'
    },
    { 
      emoji: '😐', 
      label: 'Neutral', 
      value: 5, 
      color: '#FFC107',
      description: 'Feeling okay, neither good nor bad'
    },
    { 
      emoji: '😔', 
      label: 'Low', 
      value: 3, 
      color: '#FF9800',
      description: 'Feeling down or tired'
    },
    { 
      emoji: '😢', 
      label: 'Struggling', 
      value: 1, 
      color: '#F44336',
      description: 'Feeling overwhelmed or distressed'
    }
  ];

  const ambientSounds = [
    { id: 'rain', name: 'Rain', icon: '🌧️', color: '#2196F3' },
    { id: 'forest', name: 'Forest', icon: '🌲', color: '#4CAF50' },
    { id: 'waves', name: 'Ocean Waves', icon: '🌊', color: '#03A9F4' },
    { id: 'whitenoise', name: 'White Noise', icon: '📻', color: '#9E9E9E' },
    { id: 'birds', name: 'Birds', icon: '🐦', color: '#FF9800' }
  ];

  const weatherMoodsData = [
    { id: 'sunny', icon: Sun, name: 'Sunny', color: '#FFC107' },
    { id: 'cloudy', icon: Cloud, name: 'Cloudy', color: '#BDBDBD' },
    { id: 'rainy', icon: CloudRain, name: 'Rainy', color: '#2196F3' },
    { id: 'stormy', icon: Zap, name: 'Stormy', color: '#673AB7' },
    { id: 'snowy', icon: CloudSnow, name: 'Snowy', color: '#00BCD4' },
    { id: 'windy', icon: Wind, name: 'Windy', color: '#8BC34A' }
  ];

  const registrationQuestions = [
    {
      id: 'stress_level',
      question: 'How stressed do you usually feel on a daily basis?',
      options: ['Very low', 'Moderate', 'High', 'Extremely high']
    },
    {
      id: 'anxiety_frequency',
      question: 'How often do you feel anxious or overthink things?',
      options: ['Rarely', 'Sometimes', 'Often', 'Almost always']
    },
    {
      id: 'sleep_quality',
      question: 'How would you describe your sleep lately?',
      options: ['Very poor', 'Average', 'Good', 'Very good']
    }
  ];

  const [registrationResponses, setRegistrationResponses] = useState({});

  const setResponse = (qid, value) => {
    setRegistrationResponses(prev => ({ ...prev, [qid]: value }));
  };

  const gratitudePrompts = [
    "What made you smile today?",
    "Who are you grateful for?",
    "What's something beautiful you saw?",
    "What skill or ability you are thankful for?"
  ];

  // Load saved data
  useEffect(() => {
    const savedUser = localStorage.getItem('mindshield_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed && parsed.name) {
        setUserData(parsed);
        setName(parsed.name);
        setAge(parsed.age || '');
        setStep('home');
      }
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('mindshield_moodHistory', JSON.stringify(moodHistory));
    localStorage.setItem('mindshield_user', JSON.stringify(userData));
  }, [moodHistory, userData]);

  // Mood logging
  const logMood = (moodValue, context = {}) => {
    const timestamp = Date.now();
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setMood(moodValue);
    
    const responses = {
      9: "Amazing! Your positive energy is contagious! 🌟",
      7: "Great! Keep up the good energy! ✨",
      5: "Thanks for checking in. How about a quick break?",
      3: "I'm here with you. Want to try a calming game?",
      1: "Thank you for sharing. I'm here for you. 💝"
    };

    const moodResponse = responses[moodValue] || '';
    setAiResponse(moodResponse);

    const newLog = { id: timestamp, mood: moodValue, time, date, timestamp };
    setMoodHistory(prev => [newLog, ...prev].slice(0, 50));
    
  };

  // Basic, simplified views and layout follow (same as in your snippet)

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      {/* Notifications */}
      <div className="notifications-panel">
        {notifications.map(notification => (
          <div key={notification.id} className="notification">
            <span>{notification.message}</span>
            <button onClick={() => removeNotification(notification.id)}>×</button>
          </div>
        ))}
      </div>

      <header className="header">
        <div className="header-left">
          <button onClick={() => setShowSidebar(!showSidebar)}>
            <Menu />
          </button>
          <h1>🧠 MindShield</h1>
          <div className="welcome-message">
            Welcome back, <strong>{userData?.name}</strong>!
            {streak > 0 && <span className="streak-badge">🔥 {streak} day streak</span>}
          </div>
        </div>
        <div className="header-right">
          <div className="header-actions">
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun /> : <Moon />}
            </button>
            <button onClick={() => setShowNotifications(!showNotifications)}>
              <Bell />
            </button>
            <button onClick={() => {
              if (window.confirm('Logout?')) {
                setUserData(null);
                setStep('onboarding');
              }
            }}>
              <LogOut />
            </button>
          </div>
        </div>
      </header>

      {showSidebar && (
        <div className="sidebar">
          <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
          <button onClick={() => setCurrentView('mood')}>Mood Log</button>
          <button onClick={() => setCurrentView('journal')}>Journal</button>
          <button onClick={() => setCurrentView('activities')}>Activities</button>
          <button onClick={() => setCurrentView('analytics')}>Analytics</button>
          <button onClick={() => setCurrentView('sleep')}>Sleep</button>
          <button onClick={() => setCurrentView('focus')}>Focus</button>
          <button onClick={() => setCurrentView('tasks')}>Tasks</button>
          <button onClick={() => setCurrentView('achievements')}>Achievements</button>
        </div>
      )}

      <main className="main">
        {currentView === 'dashboard' && (
          <div className="dashboard">
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <h3>📊 Quick Stats</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-value">{streak}</div>
                    <div className="stat-label">Day Streak</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>🧠 MindShield | Mental Wellness Companion</p>
      </footer>
    </div>
  );
}

export default App;