import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import './App.css';
import { 
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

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

  // Enhanced features
  const [journalEntries, setJournalEntries] = useState(() => {
    const saved = localStorage.getItem('mindshield_journal');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentJournal, setCurrentJournal] = useState('');
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [isMeditating, setIsMeditating] = useState(false);
  const [ambientSound, setAmbientSound] = useState(null);
  const [sleepData, setSleepData] = useState(() => {
    const saved = localStorage.getItem('mindshield_sleep');
    return saved ? JSON.parse(saved) : {
      hours: 7,
      quality: 'Good',
      bedtime: '22:30',
      wakeup: '06:30'
    };
  });
  const [dailyGoals, setDailyGoals] = useState(() => {
    const saved = localStorage.getItem('mindshield_goals');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Drink 8 glasses of water', completed: false },
      { id: 2, text: '30 minutes of exercise', completed: false },
      { id: 3, text: 'Meditate for 10 minutes', completed: false }
    ];
  });
  const [weatherMood, setWeatherMood] = useState('sunny');
  const [energyLevel, setEnergyLevel] = useState(70);
  const [focusTime, setFocusTime] = useState(0);
  const [breakTime, setBreakTime] = useState(0);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);

  // Gamification
  const [badges, setBadges] = useState(() => {
    const saved = localStorage.getItem('mindshield_badges');
    return saved ? JSON.parse(saved) : [];
  });
  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('mindshield_streak');
    return saved ? parseInt(saved) : 0;
  });
  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('mindshield_achievements');
    return saved ? JSON.parse(saved) : {
      totalLogs: 0,
      gamesPlayed: 0,
      tasksCompleted: 0,
      meditationMinutes: 0,
      journalEntries: 0,
      focusSessions: 0
    };
  });

  // Tasks
  const [recommendedTasks, setRecommendedTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  // Analytics
  const [analytics, setAnalytics] = useState({
    moodTrend: [],
    moodDistribution: []
  });

  const [predictiveAlert, setPredictiveAlert] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('mindshield_darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [notifications, setNotifications] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Registration
  const [registrationResponses, setRegistrationResponses] = useState({});

  // Refs for intervals
  const intervalRefs = useRef({
    breathingTimer: null,
    phaseInterval: null,
    bubbleInterval: null,
    gratitudeTimer: null,
    meditationTimer: null,
    focusTimer: null,
    breakTimer: null
  });

  // Mood options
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

  // Ambient sounds
  const ambientSounds = [
    { id: 'rain', name: 'Rain', icon: '🌧️', color: '#2196F3' },
    { id: 'forest', name: 'Forest', icon: '🌲', color: '#4CAF50' },
    { id: 'waves', name: 'Ocean', icon: '🌊', color: '#03A9F4' },
    { id: 'whitenoise', name: 'White Noise', icon: '📻', color: '#9E9E9E' },
    { id: 'birds', name: 'Birds', icon: '🐦', color: '#FF9800' }
  ];

  // Weather moods
  const weatherMoodsData = [
    { id: 'sunny', icon: '☀️', name: 'Sunny', color: '#FFC107' },
    { id: 'cloudy', icon: '☁️', name: 'Cloudy', color: '#BDBDBD' },
    { id: 'rainy', icon: '🌧️', name: 'Rainy', color: '#2196F3' },
    { id: 'stormy', icon: '⛈️', name: 'Stormy', color: '#673AB7' },
    { id: 'snowy', icon: '❄️', name: 'Snowy', color: '#00BCD4' },
    { id: 'windy', icon: '💨', name: 'Windy', color: '#8BC34A' }
  ];

  // Registration questions
  const registrationQuestions = [
    {
      id: 'stress_level',
      question: 'How stressed do you usually feel?',
      options: ['Very low', 'Moderate', 'High', 'Extremely high']
    },
    {
      id: 'sleep_quality',
      question: 'How would you describe your sleep?',
      options: ['Very poor', 'Average', 'Good', 'Very good']
    },
    {
      id: 'support_system',
      question: 'Do you have someone to talk to?',
      options: ['Yes', 'Sometimes', 'Not really', 'No']
    }
  ];

  // Gratitude prompts
  const gratitudePrompts = [
    "What made you smile today?",
    "Who are you grateful for?",
    "What's something beautiful you saw?",
    "What skill are you thankful for?"
  ];

  // Load saved data
  useEffect(() => {
    const savedUser = localStorage.getItem('mindshield_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.name) {
          setUserData(parsed);
          setName(parsed.name);
          setAge(parsed.age || '');
          setStep('home');
        }
      } catch (e) {
        console.error('Error loading user data:', e);
      }
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('mindshield_moodHistory', JSON.stringify(moodHistory));
    localStorage.setItem('mindshield_journal', JSON.stringify(journalEntries));
    localStorage.setItem('mindshield_sleep', JSON.stringify(sleepData));
    localStorage.setItem('mindshield_goals', JSON.stringify(dailyGoals));
    localStorage.setItem('mindshield_badges', JSON.stringify(badges));
    localStorage.setItem('mindshield_streak', streak.toString());
    localStorage.setItem('mindshield_achievements', JSON.stringify(achievements));
    localStorage.setItem('mindshield_darkMode', JSON.stringify(darkMode));
    if (userData) {
      localStorage.setItem('mindshield_user', JSON.stringify(userData));
    }
  }, [moodHistory, journalEntries, sleepData, dailyGoals, badges, streak, achievements, darkMode, userData]);

  // Mood logging
  const logMood = (moodValue, context = {}) => {
    const timestamp = Date.now();
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setMood(moodValue);
    
    // AI Responses
    const responses = {
      9: "Amazing! Your positive energy is contagious! 🌟",
      7: "Great! Keep up the good energy! ✨",
      5: "Thanks for checking in. How about a quick break?",
      3: "I'm here with you. Want to try a calming game?",
      1: "Thank you for sharing. I'm here for you. 💝"
    };
    
    setAiResponse(responses[moodValue] || "Thanks for sharing. How can I help?");
    
    // Create mood log
    const newLog = {
      id: timestamp,
      mood: moodValue,
      time,
      date,
      timestamp,
      weather: weatherMood,
      energy: energyLevel,
      context: context.text || ''
    };
    
    const updatedHistory = [newLog, ...moodHistory.slice(0, 49)];
    setMoodHistory(updatedHistory);
    setAchievements(prev => ({ ...prev, totalLogs: prev.totalLogs + 1 }));

    // Update streak
    const updateStreak = (history) => {
      if (history.length === 0) {
        setStreak(1);
        return;
      }
      
      const today = new Date().toDateString();
      const lastLog = history[0];
      
      if (lastLog.date === today) {
        // Already logged today, maintain streak
        setStreak(prev => prev > 0 ? prev : 1);
      } else {
        // New day, check if consecutive
        const lastLogDate = new Date(lastLog.timestamp);
        const todayDate = new Date();
        const diffDays = Math.floor((todayDate - lastLogDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          setStreak(prev => prev + 1);
        } else if (diffDays > 1) {
          setStreak(1);
        } else {
          setStreak(1);
        }
      }
    };
    
    updateStreak(updatedHistory);
    
    // Add notification
    addNotification({
      id: timestamp,
      type: 'mood_logged',
      message: `Mood logged: ${moods.find(m => m.value === moodValue)?.label}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Generate immediate tasks
    generateImmediateTasks(moodValue, context);
  };

  const generateImmediateTasks = (moodValue, context) => {
    const tasks = [];
    
    if (moodValue <= 3) {
      tasks.push({
        id: 'immediate_low_mood',
        title: 'Quick Grounding Exercise',
        description: 'Try the 5-4-3-2-1 technique',
        duration: '2 mins',
        category: 'mindfulness',
        priority: 'high',
        icon: '🌱'
      });
    }
    
    if (moodValue >= 7) {
      tasks.push({
        id: 'immediate_high_mood',
        title: 'Share Positive Energy',
        description: 'Send a kind message to someone',
        duration: '1 min',
        category: 'social',
        priority: 'low',
        icon: '💌'
      });
    }
    
    setRecommendedTasks(prev => [...tasks, ...prev.slice(0, 3)]);
  };

  // Breathing game
  const startBreathingGame = () => {
    stopAllGames();
    
    setCurrentGame('breathing');
    setBreathingPhase('INHALE');
    setBubbleSize(100);
    setGameTime(120);
    setAchievements(prev => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
    
    // Timer
    intervalRefs.current.breathingTimer = setInterval(() => {
      setGameTime(prev => {
        if (prev <= 1) {
          stopBreathingGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Breathing cycle
    let phaseIndex = 0;
    const phases = ['INHALE', 'HOLD', 'EXHALE'];
    
    const cyclePhase = () => {
      const phase = phases[phaseIndex];
      setBreathingPhase(phase);
      
      if (phase === 'INHALE') {
        let size = 100;
        intervalRefs.current.bubbleInterval = setInterval(() => {
          size += 2;
          setBubbleSize(size);
          if (size >= 200) clearInterval(intervalRefs.current.bubbleInterval);
        }, 20);
      } else if (phase === 'EXHALE') {
        let size = 200;
        intervalRefs.current.bubbleInterval = setInterval(() => {
          size -= 2;
          setBubbleSize(size);
          if (size <= 100) clearInterval(intervalRefs.current.bubbleInterval);
        }, 20);
      }
      
      phaseIndex = (phaseIndex + 1) % 3;
    };
    
    cyclePhase();
    intervalRefs.current.phaseInterval = setInterval(cyclePhase, 4000);
  };

  const stopBreathingGame = () => {
    if (intervalRefs.current.breathingTimer) clearInterval(intervalRefs.current.breathingTimer);
    if (intervalRefs.current.phaseInterval) clearInterval(intervalRefs.current.phaseInterval);
    if (intervalRefs.current.bubbleInterval) clearInterval(intervalRefs.current.bubbleInterval);
    setCurrentGame(null);
    
    // Energy boost
    setEnergyLevel(prev => Math.min(prev + 5, 100));
  };

  // Gratitude game
  const startGratitudeGame = () => {
    stopAllGames();
    
    setCurrentGame('gratitude');
    setGratitudeItems([]);
    setNewGratitude('');
    setGameTime(180);
    setAchievements(prev => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
    
    intervalRefs.current.gratitudeTimer = setInterval(() => {
      setGameTime(prev => {
        if (prev <= 1) {
          stopGratitudeGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const addGratitudeItem = () => {
    if (newGratitude.trim()) {
      const flowers = ['🌼', '🌸', '🌺', '🌻'];
      const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0'];
      
      setGratitudeItems(prev => [...prev, {
        id: Date.now(),
        text: newGratitude,
        flower: flowers[Math.floor(Math.random() * flowers.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        timestamp: Date.now()
      }]);
      setNewGratitude('');
      
      // Mood boost
      if (mood && mood < 7) {
        setMood(prev => Math.min(prev + 1, 9));
      }
    }
  };

  const stopGratitudeGame = () => {
    if (intervalRefs.current.gratitudeTimer) clearInterval(intervalRefs.current.gratitudeTimer);
    setCurrentGame(null);
    
    if (gratitudeItems.length > 0) {
      addNotification({
        id: Date.now(),
        type: 'gratitude',
        message: `Gratitude garden completed with ${gratitudeItems.length} flowers!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  };

  // Meditation
  const startMeditation = (minutes = 5) => {
    stopAllGames();
    setIsMeditating(true);
    setMeditationTimer(minutes * 60);
    
    intervalRefs.current.meditationTimer = setInterval(() => {
      setMeditationTimer(prev => {
        if (prev <= 1) {
          stopMeditation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopMeditation = () => {
    if (intervalRefs.current.meditationTimer) clearInterval(intervalRefs.current.meditationTimer);
    setIsMeditating(false);
    setMeditationTimer(0);
    setAmbientSound(null);
    
    if (meditationTimer > 0) {
      const minutes = Math.ceil(meditationTimer / 60);
      setAchievements(prev => ({ 
        ...prev, 
        meditationMinutes: prev.meditationMinutes + minutes 
      }));
    }
  };

  // Focus mode
  const startFocusMode = () => {
    setIsFocusMode(true);
    setFocusTime(25 * 60);
    setBreakTime(0);
    
    intervalRefs.current.focusTimer = setInterval(() => {
      setFocusTime(prev => {
        if (prev <= 1) {
          clearInterval(intervalRefs.current.focusTimer);
          startBreak();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const startBreak = () => {
    setBreakTime(5 * 60);
    
    intervalRefs.current.breakTimer = setInterval(() => {
      setBreakTime(prev => {
        if (prev <= 1) {
          clearInterval(intervalRefs.current.breakTimer);
          stopFocusMode();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopFocusMode = () => {
    if (intervalRefs.current.focusTimer) clearInterval(intervalRefs.current.focusTimer);
    if (intervalRefs.current.breakTimer) clearInterval(intervalRefs.current.breakTimer);
    setIsFocusMode(false);
    setFocusTime(0);
    setBreakTime(0);
    
    if (focusTime > 0 || breakTime > 0) {
      setAchievements(prev => ({ 
        ...prev, 
        focusSessions: prev.focusSessions + 1 
      }));
    }
  };

  // Stop all games
  const stopAllGames = () => {
    Object.keys(intervalRefs.current).forEach(key => {
      if (intervalRefs.current[key]) {
        clearInterval(intervalRefs.current[key]);
        intervalRefs.current[key] = null;
      }
    });
    setCurrentGame(null);
    setIsMeditating(false);
    setIsFocusMode(false);
  };

  // Journal functions
  const addJournalEntry = () => {
    if (currentJournal.trim()) {
      const sentiment = analyzeSentiment(currentJournal);
      const tags = extractTags(currentJournal);
      
      const newEntry = {
        id: Date.now(),
        text: currentJournal,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mood,
        tags,
        sentiment
      };
      
      setJournalEntries(prev => [newEntry, ...prev.slice(0, 99)]);
      setCurrentJournal('');
      setAchievements(prev => ({ ...prev, journalEntries: prev.journalEntries + 1 }));
      
      addNotification({
        id: Date.now(),
        type: 'journal',
        message: 'Journal entry saved successfully!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  };

  const extractTags = (text) => {
    const commonTags = ['work', 'family', 'friends', 'health', 'exercise', 'food', 'sleep', 'stress'];
    return commonTags.filter(tag => text.toLowerCase().includes(tag));
  };

  const analyzeSentiment = (text) => {
    const positiveWords = ['happy', 'good', 'great', 'awesome', 'excited', 'love', 'thankful', 'grateful'];
    const negativeWords = ['sad', 'bad', 'angry', 'stressed', 'tired', 'worried', 'anxious'];
    
    const words = text.toLowerCase().split(' ');
    const positiveCount = words.filter(w => positiveWords.includes(w)).length;
    const negativeCount = words.filter(w => negativeWords.includes(w)).length;
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  };

  // Sleep tracking
  const updateSleepData = (hours, quality) => {
    const newSleepData = {
      hours,
      quality,
      bedtime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      wakeup: new Date(new Date().getTime() + hours * 60 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setSleepData(newSleepData);
  };

  const calculateSleepScore = (hours, quality) => {
    let score = 0;
    if (hours >= 7 && hours <= 9) score += 50;
    else if (hours >= 6 && hours <= 10) score += 30;
    else score += 10;
    
    if (quality === 'Very good') score += 50;
    else if (quality === 'Good') score += 40;
    else if (quality === 'Average') score += 30;
    else if (quality === 'Poor') score += 20;
    else score += 10;
    
    return score;
  };

  // Daily goals
  const toggleGoal = (id) => {
    setDailyGoals(prev => prev.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  const addGoal = () => {
    const text = prompt('Enter a new goal:');
    if (text && text.trim()) {
      const newGoal = {
        id: dailyGoals.length + 1,
        text: text.trim(),
        completed: false
      };
      setDailyGoals(prev => [...prev, newGoal]);
    }
  };

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Notifications
  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 9)]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Task generation
  const generateTasks = useCallback(() => {
    const tasks = [];
    const currentHour = new Date().getHours();

    // Mood-based tasks
    if (mood !== null) {
      if (mood <= 3) {
        tasks.push({
          id: 'low_mood_1',
          title: '5-Minute Gratitude Practice',
          description: 'Write down 3 specific things you appreciate',
          duration: '5 mins',
          category: 'writing',
          priority: 'high',
          icon: '📝'
        });
      } else if (mood >= 7) {
        tasks.push({
          id: 'high_mood_1',
          title: 'Share Positive Energy',
          description: 'Send a kind message to someone',
          duration: '2 mins',
          category: 'social',
          priority: 'low',
          icon: '💌'
        });
      }
    }

    // Time-based tasks
    if (currentHour >= 6 && currentHour <= 10) {
      tasks.push({
        id: 'morning_1',
        title: 'Morning Intention Setting',
        description: 'Set one positive intention for the day',
        duration: '2 mins',
        category: 'mindfulness',
        priority: 'medium',
        icon: '🌅'
      });
    }

    if (currentHour >= 14 && currentHour <= 16) {
      tasks.push({
        id: 'afternoon_1',
        title: 'Afternoon Reset',
        description: 'Stand up, stretch, and take 5 deep breaths',
        duration: '1 min',
        category: 'physical',
        priority: 'medium',
        icon: '🔄'
      });
    }

    // Energy-based tasks
    if (energyLevel < 50) {
      tasks.push({
        id: 'energy_1',
        title: 'Energy Boost',
        description: 'Drink water and do 2 minutes of stretching',
        duration: '3 mins',
        category: 'physical',
        priority: 'medium',
        icon: '⚡'
      });
    }

    setRecommendedTasks(tasks.slice(0, 4));
  }, [mood, energyLevel]);

  const completeTask = (taskId) => {
    const task = recommendedTasks.find(t => t.id === taskId);
    if (task) {
      setCompletedTasks(prev => [...prev, { 
        ...task, 
        completedAt: new Date().toISOString()
      }]);
      setRecommendedTasks(prev => prev.filter(t => t.id !== taskId));
      
      setAchievements(prev => ({
        ...prev,
        tasksCompleted: prev.tasksCompleted + 1
      }));
      
      // Energy boost
      setEnergyLevel(prev => Math.min(prev + 5, 100));
      
      addNotification({
        id: Date.now(),
        type: 'task_completed',
        message: `Task completed: ${task.title}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  };

  // Analytics
  const analyzePatterns = useCallback(() => {
    if (moodHistory.length < 2) return;
    
    const moodDistribution = calculateMoodDistribution(moodHistory);
    const moodTrend = calculateTrend(moodHistory);
    
    setAnalytics({
      moodTrend,
      moodDistribution
    });
    
    // Check for stress patterns
    if (moodHistory.length >= 3) {
      const recentMoods = moodHistory.slice(0, 3).map(log => log.mood);
      const avgMood = recentMoods.reduce((a, b) => a + b) / recentMoods.length;
      
      if (avgMood < 4) {
        setPredictiveAlert({
          level: 'MEDIUM',
          message: 'Low mood pattern detected',
          suggestions: [
            'Try a breathing exercise',
            'Practice gratitude',
            'Take a short walk'
          ]
        });
      }
    }
  }, [moodHistory]);

  const calculateMoodDistribution = (history) => {
    const distribution = {
      'Excellent': 0,
      'Good': 0,
      'Neutral': 0,
      'Low': 0,
      'Struggling': 0
    };
    
    history.forEach(log => {
      const moodValue = log.mood;
      if (moodValue >= 8) distribution['Excellent']++;
      else if (moodValue >= 6) distribution['Good']++;
      else if (moodValue === 5) distribution['Neutral']++;
      else if (moodValue >= 3) distribution['Low']++;
      else distribution['Struggling']++;
    });
    
    return Object.entries(distribution)
      .filter(([_, count]) => count > 0)
      .map(([name, value]) => ({
        name,
        value,
        color: moods.find(m => m.label === name)?.color || '#8884d8'
      }));
  };

  const calculateTrend = (history) => {
    if (history.length < 2) return [];
    
    return history.slice(0, 7).reverse().map((log, index, arr) => {
      const prevMood = index > 0 ? arr[index - 1].mood : log.mood;
      return {
        date: log.date,
        time: log.time,
        mood: log.mood,
        trend: log.mood - prevMood
      };
    });
  };

  // Badge system
  const checkBadges = useCallback(() => {
    const newBadges = [];
    const existingBadgeIds = badges.map(b => b.id);

    if (streak >= 7 && !existingBadgeIds.includes('7day_streak')) {
      newBadges.push({
        id: '7day_streak',
        name: 'Week Warrior',
        description: '7-day mood logging streak',
        icon: '🔥'
      });
    }

    if (journalEntries.length >= 10 && !existingBadgeIds.includes('journal_keeper')) {
      newBadges.push({
        id: 'journal_keeper',
        name: 'Reflection Pro',
        description: '10+ journal entries',
        icon: '📔'
      });
    }

    if (achievements.meditationMinutes >= 60 && !existingBadgeIds.includes('meditation_master')) {
      newBadges.push({
        id: 'meditation_master',
        name: 'Zen Master',
        description: '60+ minutes of meditation',
        icon: '🧘'
      });
    }

    if (newBadges.length > 0) {
      setBadges(prev => [...prev, ...newBadges]);
      newBadges.forEach(badge => {
        addNotification({
          id: Date.now(),
          type: 'badge',
          message: `🎉 New Badge: ${badge.name}! ${badge.description}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      });
    }
  }, [streak, journalEntries.length, achievements.meditationMinutes, badges]);

  // Registration
  const setResponse = (qid, value) => {
    setRegistrationResponses(prev => ({ ...prev, [qid]: value }));
  };

  const handleRegister = () => {
    if (!name.trim() || !String(age).trim()) {
      alert('Please enter your name and age');
      return;
    }

    const ageNum = parseInt(age);
    if (Number.isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
      alert('Age must be between 13 and 120');
      return;
    }

    const missing = registrationQuestions.filter(q => !registrationResponses[q.id]);
    if (missing.length > 0) {
      alert('Please answer all questions to continue');
      return;
    }

    setLoading(true);

    const userProfile = { 
      id: `user-${Date.now()}`,
      name: name.trim(), 
      age: ageNum,
      responses: registrationResponses,
      createdAt: new Date().toISOString()
    };

    setUserData(userProfile);
    setStep('home');
    setLoading(false);

    addNotification({
      id: Date.now(),
      type: 'welcome',
      message: `Welcome to MindShield, ${name.trim()}! 🎉`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  // Export data
  const exportData = () => {
    const data = {
      user: userData,
      moodHistory: moodHistory,
      journalEntries: journalEntries,
      achievements: achievements,
      sleepData: sleepData,
      dailyGoals: dailyGoals,
      badges: badges,
      streak: streak
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = `mindshield-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    addNotification({
      id: Date.now(),
      type: 'export',
      message: 'Data exported successfully!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  // Chart data
  const chartData = useMemo(() => {
    if (moodHistory.length === 0) return [];
    
    const recentLogs = [...moodHistory.slice(0, 7)].reverse();
    return recentLogs.map(log => ({
      name: log.date,
      mood: log.mood,
      time: log.time
    }));
  }, [moodHistory]);

  const weeklySummary = useMemo(() => {
    if (moodHistory.length === 0) return null;
    
    const last7Days = moodHistory.slice(0, 7);
    const avgMood = last7Days.reduce((sum, log) => sum + log.mood, 0) / last7Days.length;
    const bestMood = Math.max(...last7Days.map(log => log.mood));
    const worstMood = Math.min(...last7Days.map(log => log.mood));
    
    return {
      average: avgMood.toFixed(1),
      best: bestMood,
      worst: worstMood,
      totalLogs: last7Days.length
    };
  }, [moodHistory]);

  // Effects
  useEffect(() => {
    generateTasks();
  }, [mood, energyLevel, generateTasks]);

  useEffect(() => {
    analyzePatterns();
    checkBadges();
  }, [moodHistory, analyzePatterns, checkBadges]);

  useEffect(() => {
    return () => {
      stopAllGames();
    };
  }, []);

  // Onboarding Screen
  if (step === 'onboarding') {
    return (
      <div className={`onboarding ${darkMode ? 'dark-mode' : ''}`}>
        <div className="onboarding-card">
          <div className="onboarding-header">
            <h1 className="app-title">🧠 MindShield</h1>
            <p className="subtitle">Your AI Mental Wellness Companion</p>
            <p className="tagline">Track • Understand • Improve Your Mental Wellbeing</p>
          </div>

          <div className="form-section">
            <h3>Create Your Profile</h3>
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
              />
              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="form-input number-input"
                min="13"
                max="120"
              />
            </div>
          </div>

          <div className="questions-section">
            <div className="questions-header">
              <h3>Quick Mental Check-up</h3>
              <p className="helper-text">These questions help personalize your experience</p>
            </div>

            <div className="question-grid">
              {registrationQuestions.map(q => (
                <div key={q.id} className="question-item">
                  <label>{q.question}</label>
                  <div className="option-grid">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`option-btn ${registrationResponses[q.id] === opt ? 'selected' : ''}`}
                        onClick={() => setResponse(q.id, opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="submit-section">
            <button
              onClick={handleRegister}
              disabled={!name || !age || loading || Object.keys(registrationResponses).length < registrationQuestions.length}
              className="btn-submit"
            >
              {loading ? (
                <span className="loading-spinner"></span>
              ) : (
                'Start Your Journey →'
              )}
            </button>

            <div className="privacy-notice">
              <p className="lock-icon">🔒 Your data stays private and secure</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main App
  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      {/* Notifications Panel */}
      {showNotifications && (
        <div className="notifications-panel">
          <div className="notifications-header">
            <h3>Notifications</h3>
            <button className="clear-all" onClick={clearAllNotifications}>
              Clear All
            </button>
          </div>
          <div className="notifications-list">
            {notifications.length === 0 ? (
              <div className="empty-notifications">
                <span>🔔</span>
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div key={notification.id} className="notification">
                  <div className="notification-content">
                    <p className="notification-message">{notification.message}</p>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                  <button 
                    className="notification-close"
                    onClick={() => removeNotification(notification.id)}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <header className="header">
        <div className="header-left">
          <button 
            className="sidebar-toggle"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            {showSidebar ? '◀' : '▶'}
          </button>
          <h1>🧠 MindShield</h1>
          <div className="welcome-message">
            Welcome back, <strong>{userData?.name || name || 'Guest'}</strong>!
            {streak > 0 && <span className="streak-badge">🔥 {streak} day streak</span>}
          </div>
        </div>
        <div className="header-right">
          <div className="user-stats">
            <span>📊 {moodHistory.length} logs</span>
            <span>🎮 {achievements.gamesPlayed} games</span>
            <span>📔 {journalEntries.length} journal</span>
            <span>⚡ {energyLevel}% energy</span>
          </div>
          <div className="header-actions">
            <button 
              className="notification-button"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔
              {notifications.length > 0 && (
                <span className="notification-count">{notifications.length}</span>
              )}
            </button>
            <button 
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button 
              className="export-btn"
              onClick={exportData}
            >
              Export Data
            </button>
            <button 
              className="logout-btn"
              onClick={() => {
                if (window.confirm('Are you sure you want to logout?')) {
                  stopAllGames();
                  setUserData(null);
                  setName('');
                  setAge('');
                  setStep('onboarding');
                }
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        {/* Sidebar */}
        {showSidebar && (
          <aside className="sidebar">
            <nav className="sidebar-nav">
              <button 
                className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
                onClick={() => setCurrentView('dashboard')}
              >
                <span className="nav-icon">📊</span>
                <span>Dashboard</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'mood' ? 'active' : ''}`}
                onClick={() => setCurrentView('mood')}
              >
                <span className="nav-icon">😊</span>
                <span>Mood Log</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'journal' ? 'active' : ''}`}
                onClick={() => setCurrentView('journal')}
              >
                <span className="nav-icon">📔</span>
                <span>Journal</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'games' ? 'active' : ''}`}
                onClick={() => setCurrentView('games')}
              >
                <span className="nav-icon">🎮</span>
                <span>Activities</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'analytics' ? 'active' : ''}`}
                onClick={() => setCurrentView('analytics')}
              >
                <span className="nav-icon">📈</span>
                <span>Analytics</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'sleep' ? 'active' : ''}`}
                onClick={() => setCurrentView('sleep')}
              >
                <span className="nav-icon">😴</span>
                <span>Sleep</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'focus' ? 'active' : ''}`}
                onClick={() => setCurrentView('focus')}
              >
                <span className="nav-icon">🎯</span>
                <span>Focus</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'tasks' ? 'active' : ''}`}
                onClick={() => setCurrentView('tasks')}
              >
                <span className="nav-icon">📝</span>
                <span>Tasks</span>
              </button>
              <button 
                className={`nav-item ${currentView === 'achievements' ? 'active' : ''}`}
                onClick={() => setCurrentView('achievements')}
              >
                <span className="nav-icon">🏆</span>
                <span>Achievements</span>
              </button>
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <div className={`main-content ${showSidebar ? 'with-sidebar' : ''}`}>
          {/* Dashboard View */}
          {currentView === 'dashboard' && (
            <div className="dashboard">
              <div className="dashboard-grid">
                <div className="dashboard-card quick-stats">
                  <h3>📊 Quick Stats</h3>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-value">{streak}</div>
                      <div className="stat-label">Day Streak</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{moodHistory.length}</div>
                      <div className="stat-label">Mood Logs</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{journalEntries.length}</div>
                      <div className="stat-label">Journal Entries</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{achievements.tasksCompleted}</div>
                      <div className="stat-label">Tasks Done</div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card mood-weather">
                  <h3>😊 Current Mood</h3>
                  {mood ? (
                    <div className="current-mood-display">
                      <span className="mood-emoji-large">
                        {moods.find(m => m.value === mood)?.emoji}
                      </span>
                      <div className="mood-info">
                        <h4>{moods.find(m => m.value === mood)?.label}</h4>
                        <p>{moods.find(m => m.value === mood)?.description}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="no-mood">Log your mood to see insights</p>
                  )}
                  
                  <div className="weather-selector">
                    <p>How's your weather?</p>
                    <div className="weather-options">
                      {weatherMoodsData.map(w => (
                        <button
                          key={w.id}
                          className={`weather-option ${weatherMood === w.id ? 'selected' : ''}`}
                          onClick={() => setWeatherMood(w.id)}
                          style={{ backgroundColor: w.color }}
                        >
                          <span className="weather-icon">{w.icon}</span>
                          <span className="weather-name">{w.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dashboard-card energy-level">
                  <h3>⚡ Energy Level</h3>
                  <div className="energy-meter">
                    <div 
                      className="energy-fill"
                      style={{ width: `${energyLevel}%` }}
                    ></div>
                    <span className="energy-value">{energyLevel}%</span>
                  </div>
                  <div className="energy-controls">
                    <button 
                      className="energy-btn"
                      onClick={() => setEnergyLevel(Math.max(energyLevel - 10, 0))}
                    >
                      -
                    </button>
                    <button 
                      className="energy-btn"
                      onClick={() => setEnergyLevel(Math.min(energyLevel + 10, 100))}
                    >
                      +
                    </button>
                  </div>
                  <p className="energy-tip">
                    {energyLevel > 70 ? 'Great energy! Perfect for challenging tasks.' :
                     energyLevel > 40 ? 'Moderate energy. Take breaks as needed.' :
                     'Low energy. Consider resting or light activity.'}
                  </p>
                </div>

                <div className="dashboard-card goals-card">
                  <h3>🎯 Daily Goals</h3>
                  <div className="goals-list">
                    {dailyGoals.map(goal => (
                      <div key={goal.id} className="goal-item">
                        <input
                          type="checkbox"
                          checked={goal.completed}
                          onChange={() => toggleGoal(goal.id)}
                          className="goal-checkbox"
                        />
                        <span className={`goal-text ${goal.completed ? 'completed' : ''}`}>
                          {goal.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button 
                    className="add-goal-btn"
                    onClick={addGoal}
                  >
                    + Add Goal
                  </button>
                </div>

                <div className="dashboard-card quick-actions">
                  <h3>🚀 Quick Actions</h3>
                  <div className="action-grid">
                    <button 
                      className="action-card"
                      onClick={() => {
                        setCurrentView('mood');
                        setTimeout(() => {
                          const moodValue = moods[Math.floor(Math.random() * moods.length)].value;
                          logMood(moodValue);
                        }, 100);
                      }}
                    >
                      <span className="action-icon">😊</span>
                      <span className="action-text">Quick Mood Log</span>
                    </button>
                    <button 
                      className="action-card"
                      onClick={() => {
                        setCurrentView('games');
                        setTimeout(() => startBreathingGame(), 100);
                      }}
                    >
                      <span className="action-icon">🌀</span>
                      <span className="action-text">Breathing Exercise</span>
                    </button>
                    <button 
                      className="action-card"
                      onClick={() => {
                        setCurrentView('focus');
                        startFocusMode();
                      }}
                    >
                      <span className="action-icon">🎯</span>
                      <span className="action-text">Start Focus</span>
                    </button>
                    <button 
                      className="action-card"
                      onClick={() => {
                        setCurrentView('journal');
                        setCurrentJournal(gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)]);
                      }}
                    >
                      <span className="action-icon">📔</span>
                      <span className="action-text">Quick Journal</span>
                    </button>
                  </div>
                </div>

                {weeklySummary && (
                  <div className="dashboard-card weekly-summary">
                    <h3>📅 Weekly Summary</h3>
                    <div className="summary-stats">
                      <div className="summary-item">
                        <div className="summary-label">Avg Mood</div>
                        <div className="summary-value">{weeklySummary.average}/9</div>
                      </div>
                      <div className="summary-item">
                        <div className="summary-label">Best Mood</div>
                        <div className="summary-value">{weeklySummary.best}/9</div>
                      </div>
                      <div className="summary-item">
                        <div className="summary-label">Total Logs</div>
                        <div className="summary-value">{weeklySummary.totalLogs}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mood View */}
          {currentView === 'mood' && (
            <section className="mood-section">
              <h2>How are you feeling right now?</h2>
              
              <div className="mood-context">
                <textarea
                  placeholder="What's influencing your mood today? (Optional)"
                  value={currentJournal}
                  onChange={(e) => setCurrentJournal(e.target.value)}
                  className="context-input"
                  rows={3}
                />
              </div>
              
              <div className="mood-grid">
                {moods.map(m => (
                  <button
                    key={m.value}
                    className="mood-btn"
                    style={{ backgroundColor: m.color }}
                    onClick={() => logMood(m.value, { 
                      text: currentJournal,
                      tags: extractTags(currentJournal)
                    })}
                  >
                    <span className="emoji">{m.emoji}</span>
                    <span className="label">{m.label}</span>
                    <span className="description">{m.description}</span>
                  </button>
                ))}
              </div>
              
              {aiResponse && (
                <div className="ai-response">
                  <div className="ai-header">
                    <span className="ai-icon">🤖</span>
                    <h3>AI Companion Response:</h3>
                  </div>
                  <p className="ai-message">{aiResponse}</p>
                  <div className="ai-suggestions">
                    <button 
                      className="btn-suggestion"
                      onClick={() => {
                        setCurrentView('games');
                        setTimeout(() => startBreathingGame(), 100);
                      }}
                    >
                      🌀 Try Breathing Exercise
                    </button>
                    <button 
                      className="btn-suggestion"
                      onClick={() => setCurrentView('tasks')}
                    >
                      📝 View Personalized Tasks
                    </button>
                  </div>
                </div>
              )}

              <div className="recent-moods-section">
                <h3>📊 Your Recent Mood Logs</h3>
                {moodHistory.length > 0 ? (
                  <div className="history-list">
                    {moodHistory.slice(0, 5).map(log => (
                      <div key={log.id} className="history-item">
                        <span className="mood-emoji">
                          {moods.find(m => m.value === log.mood)?.emoji}
                        </span>
                        <div className="history-details">
                          <span className="mood-label">
                            {moods.find(m => m.value === log.mood)?.label}
                          </span>
                          <span className="time">{log.time} • {log.date}</span>
                        </div>
                        <div className="mood-value">{log.mood}/9</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty">No mood logs yet. Log your first mood above!</p>
                )}
              </div>
            </section>
          )}

          {/* Journal View */}
          {currentView === 'journal' && (
            <section className="journal-section">
              <h2>📔 Personal Journal</h2>
              
              <div className="journal-editor">
                <textarea
                  value={currentJournal}
                  onChange={(e) => setCurrentJournal(e.target.value)}
                  placeholder="What's on your mind today? Write freely..."
                  className="journal-input"
                  rows={8}
                />
                <div className="journal-actions">
                  <button 
                    className="btn-primary"
                    onClick={addJournalEntry}
                    disabled={!currentJournal.trim()}
                  >
                    Save Entry
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={() => setCurrentJournal('')}
                  >
                    Clear
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      const prompt = gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)];
                      setCurrentJournal(prompt + ' ');
                    }}
                  >
                    Get Prompt
                  </button>
                </div>
              </div>

              <div className="journal-entries">
                <h3>📚 Your Journal Entries</h3>
                {journalEntries.length > 0 ? (
                  <div className="entries-list">
                    {journalEntries.slice(0, 5).map(entry => (
                      <div key={entry.id} className="journal-entry">
                        <div className="entry-header">
                          <span className="entry-date">{entry.date} • {entry.time}</span>
                          {entry.sentiment && (
                            <span className={`sentiment-badge ${entry.sentiment}`}>
                              {entry.sentiment}
                            </span>
                          )}
                        </div>
                        <p className="entry-text">{entry.text}</p>
                        {entry.tags && entry.tags.length > 0 && (
                          <div className="entry-tags">
                            {entry.tags.map(tag => (
                              <span key={tag} className="tag">{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty">No journal entries yet. Start writing above!</p>
                )}
              </div>
            </section>
          )}

          {/* Games/Activities View */}
          {currentView === 'games' && (
            <section className="games-section">
              <h2>🎮 Wellness Activities</h2>
              
              {currentGame === null && !isMeditating ? (
                <div className="games-grid">
                  <div className="game-card breathing-card">
                    <div className="game-icon">🌀</div>
                    <h3>Breathing Bubble</h3>
                    <p>Follow the expanding bubble to regulate your breathing</p>
                    <div className="game-stats">
                      <span>⏱️ 2 minutes</span>
                      <span>❤️ Reduces stress</span>
                    </div>
                    <button 
                      className="btn-game"
                      onClick={startBreathingGame}
                    >
                      Start Breathing Exercise
                    </button>
                  </div>
                  
                  <div className="game-card gratitude-card">
                    <div className="game-icon">🌼</div>
                    <h3>Gratitude Garden</h3>
                    <p>Plant flowers by listing things you're thankful for</p>
                    <div className="game-stats">
                      <span>⏱️ 3 minutes</span>
                      <span>😊 Boosts mood</span>
                    </div>
                    <button 
                      className="btn-game"
                      onClick={startGratitudeGame}
                    >
                      Start Gratitude Practice
                    </button>
                  </div>

                  <div className="game-card meditation-card">
                    <div className="game-icon">🧘</div>
                    <h3>Meditation Timer</h3>
                    <p>Guided or silent meditation with ambient sounds</p>
                    <div className="meditation-options">
                      <button onClick={() => startMeditation(5)}>5 min</button>
                      <button onClick={() => startMeditation(10)}>10 min</button>
                      <button onClick={() => startMeditation(15)}>15 min</button>
                    </div>
                    <div className="ambient-sounds">
                      <p>Ambient sounds:</p>
                      <div className="sound-options">
                        {ambientSounds.map(sound => (
                          <button
                            key={sound.id}
                            className={`sound-btn ${ambientSound === sound.id ? 'active' : ''}`}
                            onClick={() => setAmbientSound(sound.id)}
                            style={{ backgroundColor: sound.color }}
                          >
                            {sound.icon} {sound.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : currentGame === 'breathing' ? (
                <div className="game-active breathing-game">
                  <div className="game-header">
                    <h3>🌀 Breathing Exercise</h3>
                    <div className="game-timer">
                      <span className="timer-value">{formatTime(gameTime)}</span>
                    </div>
                  </div>
                  
                  <div className="breathing-instructions">
                    <p>Follow the pattern: <strong className="phase-text">{breathingPhase}</strong></p>
                    <p>Inhale (4s) → Hold (4s) → Exhale (4s)</p>
                  </div>
                  
                  <div className="bubble-container">
                    <div 
                      className="bubble"
                      style={{
                        width: `${bubbleSize}px`,
                        height: `${bubbleSize}px`,
                        backgroundColor: breathingPhase === 'INHALE' ? '#4CAF50' : 
                                       breathingPhase === 'HOLD' ? '#2196F3' : '#FF9800'
                      }}
                    >
                      <div className="bubble-text">{breathingPhase}</div>
                    </div>
                  </div>
                  
                  <div className="game-actions">
                    <button 
                      className="btn-stop"
                      onClick={stopBreathingGame}
                    >
                      Stop Exercise
                    </button>
                  </div>
                </div>
              ) : currentGame === 'gratitude' ? (
                <div className="game-active gratitude-game">
                  <div className="game-header">
                    <h3>🌼 Gratitude Garden</h3>
                    <div className="game-timer">
                      <span className="timer-value">{formatTime(gameTime)}</span>
                    </div>
                  </div>
                  
                  <div className="garden-display">
                    {gratitudeItems.length === 0 ? (
                      <div className="empty-garden">
                        <div className="empty-icon">🌱</div>
                        <p>Your garden is waiting to bloom!</p>
                      </div>
                    ) : (
                      <div className="flowers-grid">
                        {gratitudeItems.map(item => (
                          <div 
                            key={item.id} 
                            className="flower-item"
                            style={{ color: item.color }}
                          >
                            <div className="flower-icon">{item.flower}</div>
                            <div className="flower-text">{item.text}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="gratitude-input">
                    <input
                      type="text"
                      placeholder="I'm thankful for..."
                      value={newGratitude}
                      onChange={(e) => setNewGratitude(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addGratitudeItem()}
                      className="gratitude-field"
                    />
                    <button 
                      className="btn-add"
                      onClick={addGratitudeItem}
                      disabled={!newGratitude.trim()}
                    >
                      Add Flower 🌸
                    </button>
                  </div>
                  
                  <div className="game-actions">
                    <button 
                      className="btn-stop"
                      onClick={stopGratitudeGame}
                    >
                      Finish Gardening
                    </button>
                  </div>
                </div>
              ) : isMeditating ? (
                <div className="meditation-active">
                  <div className="meditation-header">
                    <h3>🧘 Meditation Session</h3>
                    <div className="meditation-timer">
                      <span className="timer-value">{formatTime(meditationTimer)}</span>
                    </div>
                  </div>
                  
                  <div className="meditation-content">
                    <div className="meditation-visual">
                      <div className="breathing-circle"></div>
                      <p className="meditation-instruction">Focus on your breath...</p>
                    </div>
                    
                    <div className="meditation-actions">
                      <button 
                        className="btn-stop"
                        onClick={stopMeditation}
                      >
                        Stop Meditation
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </section>
          )}

          {/* Analytics View */}
          {currentView === 'analytics' && (
            <div className="analytics-dashboard">
              <h2>📈 Analytics & Insights</h2>
              
              {moodHistory.length > 0 ? (
                <>
                  <div className="stats-overview">
                    <div className="stat-card">
                      <div className="stat-icon">📊</div>
                      <div className="stat-content">
                        <h3>Total Logs</h3>
                        <p className="stat-number">{moodHistory.length}</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📅</div>
                      <div className="stat-content">
                        <h3>Current Streak</h3>
                        <p className="stat-number">{streak} days</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">😊</div>
                      <div className="stat-content">
                        <h3>Avg Mood</h3>
                        <p className="stat-number">
                          {weeklySummary ? weeklySummary.average : '0'}/9
                        </p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">⚡</div>
                      <div className="stat-content">
                        <h3>Energy Level</h3>
                        <p className="stat-number">{energyLevel}%</p>
                      </div>
                    </div>
                  </div>

                  <div className="charts-grid">
                    <div className="chart-container">
                      <h3>📈 Mood Trend</h3>
                      <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis domain={[0, 10]} />
                            <Tooltip />
                            <Line 
                              type="monotone" 
                              dataKey="mood" 
                              stroke="#667eea" 
                              strokeWidth={2}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="chart-container">
                      <h3>📊 Mood Distribution</h3>
                      <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={analytics.moodDistribution}
                              cx="50%"
                              cy="50%"
                              labelLine={true}
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              {analytics.moodDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {predictiveAlert && (
                    <div className="stress-alert-card">
                      <div className="alert-header">
                        <span className="alert-icon">⚠️</span>
                        <h3>Stress Alert</h3>
                        <span className={`alert-level ${predictiveAlert.level.toLowerCase()}`}>
                          {predictiveAlert.level} RISK
                        </span>
                      </div>
                      <div className="alert-content">
                        <p className="alert-message">{predictiveAlert.message}</p>
                        <div className="alert-suggestions">
                          <h4>Suggestions:</h4>
                          <ul>
                            {predictiveAlert.suggestions.map((suggestion, idx) => (
                              <li key={idx}>{suggestion}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="alert-actions">
                        <button 
                          className="btn-primary"
                          onClick={() => {
                            setCurrentView('games');
                            setTimeout(() => startBreathingGame(), 100);
                          }}
                        >
                          🌀 Start Breathing Exercise
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="empty-analytics">
                  <div className="empty-icon">📊</div>
                  <h3>No Analytics Data Yet</h3>
                  <p>Log your mood for a few days to see patterns and insights!</p>
                  <button 
                    className="btn-primary"
                    onClick={() => setCurrentView('mood')}
                  >
                    Log Your First Mood
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sleep View */}
          {currentView === 'sleep' && (
            <section className="sleep-section">
              <h2>😴 Sleep Tracking</h2>
              
              <div className="sleep-dashboard">
                <div className="sleep-stats">
                  <div className="sleep-stat">
                    <h4>Last Night's Sleep</h4>
                    <div className="sleep-value">{sleepData.hours} hours</div>
                    <div className="sleep-quality">{sleepData.quality} quality</div>
                  </div>
                  <div className="sleep-stat">
                    <h4>Sleep Score</h4>
                    <div className="sleep-score">
                      {calculateSleepScore(sleepData.hours, sleepData.quality)}/100
                    </div>
                    <div className="score-bar">
                      <div 
                        className="score-fill"
                        style={{ width: `${calculateSleepScore(sleepData.hours, sleepData.quality)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="sleep-controls">
                  <h3>Log Your Sleep</h3>
                  <div className="sleep-inputs">
                    <div className="input-group">
                      <label>Hours Slept:</label>
                      <input
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={sleepData.hours}
                        onChange={(e) => updateSleepData(parseFloat(e.target.value), sleepData.quality)}
                        className="sleep-input"
                      />
                    </div>
                    <div className="input-group">
                      <label>Sleep Quality:</label>
                      <select
                        value={sleepData.quality}
                        onChange={(e) => updateSleepData(sleepData.hours, e.target.value)}
                        className="sleep-select"
                      >
                        <option value="Very poor">Very poor</option>
                        <option value="Poor">Poor</option>
                        <option value="Average">Average</option>
                        <option value="Good">Good</option>
                        <option value="Very good">Very good</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Focus View */}
          {currentView === 'focus' && (
            <section className="focus-section">
              <h2>🎯 Focus Mode</h2>
              
              <div className="focus-dashboard">
                <div className="focus-timer">
                  {isFocusMode ? (
                    <div className="focus-active">
                      <h3>Focus Time</h3>
                      <div className="timer-display">{formatTime(focusTime)}</div>
                      <button 
                        className="btn-stop"
                        onClick={stopFocusMode}
                      >
                        Stop Session
                      </button>
                    </div>
                  ) : breakTime > 0 ? (
                    <div className="break-active">
                      <h3>Break Time</h3>
                      <div className="timer-display">{formatTime(breakTime)}</div>
                    </div>
                  ) : (
                    <div className="focus-ready">
                      <h3>Ready to Focus?</h3>
                      <button 
                        className="btn-primary"
                        onClick={startFocusMode}
                      >
                        Start 25-min Focus Session
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Tasks View */}
          {currentView === 'tasks' && (
            <section className="tasks-section">
              <h2>📝 Personalized Tasks</h2>
              
              <div className="tasks-container">
                <h3>🎯 Recommended for You</h3>
                {recommendedTasks.length === 0 ? (
                  <div className="no-tasks">
                    <p>Complete more mood logs to get personalized recommendations.</p>
                    <button 
                      className="btn-primary"
                      onClick={() => setCurrentView('mood')}
                    >
                      Log Your Mood
                    </button>
                  </div>
                ) : (
                  <div className="tasks-list">
                    {recommendedTasks.map(task => (
                      <div key={task.id} className="task-item">
                        <div className="task-icon">{task.icon}</div>
                        <div className="task-content">
                          <div className="task-header">
                            <h4>{task.title}</h4>
                            <span className={`task-priority ${task.priority}`}>
                              {task.priority}
                            </span>
                          </div>
                          <p className="task-description">{task.description}</p>
                          <div className="task-footer">
                            <span className="task-duration">⏱️ {task.duration}</span>
                            <span className="task-category">🏷️ {task.category}</span>
                          </div>
                        </div>
                        <button 
                          className="btn-complete"
                          onClick={() => completeTask(task.id)}
                        >
                          Complete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {completedTasks.length > 0 && (
                <div className="completed-tasks">
                  <h3>✅ Completed Tasks</h3>
                  <div className="completed-list">
                    {completedTasks.slice(0, 3).map((task, index) => (
                      <div key={index} className="completed-task">
                        <div className="completed-icon">✅</div>
                        <div className="completed-details">
                          <span className="completed-title">{task.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Achievements View */}
          {currentView === 'achievements' && (
            <section className="achievements-section">
              <div className="achievements-header">
                <h2>🏆 Achievements</h2>
                <div className="streak-display">
                  <div className="streak-icon-large">🔥</div>
                  <div className="streak-info-large">
                    <h3>{streak} Day Streak</h3>
                    <p>Keep logging your mood daily!</p>
                  </div>
                </div>
              </div>

              <div className="badges-container">
                <h3>🎖️ Badges Earned</h3>
                {badges.length === 0 ? (
                  <div className="no-badges">
                    <p>No badges yet. Keep using the app to earn badges!</p>
                  </div>
                ) : (
                  <div className="badges-grid">
                    {badges.map(badge => (
                      <div key={badge.id} className="badge-item">
                        <div className="badge-icon-large">{badge.icon}</div>
                        <div className="badge-info">
                          <h4>{badge.name}</h4>
                          <p className="badge-description">{badge.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="achievements-stats">
                <h3>📊 Your Statistics</h3>
                <div className="stats-grid-large">
                  <div className="stat-item-large">
                    <div className="stat-icon">📝</div>
                    <div className="stat-content-large">
                      <div className="stat-value-large">{moodHistory.length}</div>
                      <div className="stat-label-large">Moods Logged</div>
                    </div>
                  </div>
                  <div className="stat-item-large">
                    <div className="stat-icon">🎮</div>
                    <div className="stat-content-large">
                      <div className="stat-value-large">{achievements.gamesPlayed}</div>
                      <div className="stat-label-large">Games Played</div>
                    </div>
                  </div>
                  <div className="stat-item-large">
                    <div className="stat-icon">📔</div>
                    <div className="stat-content-large">
                      <div className="stat-value-large">{journalEntries.length}</div>
                      <div className="stat-label-large">Journal Entries</div>
                    </div>
                  </div>
                  <div className="stat-item-large">
                    <div className="stat-icon">🧘</div>
                    <div className="stat-content-large">
                      <div className="stat-value-large">{achievements.meditationMinutes}</div>
                      <div className="stat-label-large">Meditation Mins</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>🧠 MindShield | AI Mental Wellness Companion</p>
          <div className="footer-links">
            <span className="crisis">
              <strong>Need immediate help?</strong> Call: 988 or text HOME to 741741
            </span>
            <span className="copyright">© 2024 MindShield</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;