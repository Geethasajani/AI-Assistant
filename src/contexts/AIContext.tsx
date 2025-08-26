import React, { createContext, useContext, useState, useReducer } from 'react';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  category: string;
  createdAt: string;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: 'text' | 'task' | 'reminder' | 'suggestion';
}

interface AIState {
  tasks: Task[];
  messages: Message[];
  isListening: boolean;
  currentAgent: string;
}

type AIAction = 
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LISTENING'; payload: boolean }
  | { type: 'SET_AGENT'; payload: string };

const initialState: AIState = {
  tasks: [],
  messages: [],
  isListening: false,
  currentAgent: 'Aria'
};

function aiReducer(state: AIState, action: AIAction): AIState {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        )
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(task => task.id !== action.payload) };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_LISTENING':
      return { ...state, isListening: action.payload };
    case 'SET_AGENT':
      return { ...state, currentAgent: action.payload };
    default:
      return state;
  }
}

interface AIContextType {
  state: AIState;
  dispatch: React.Dispatch<AIAction>;
  sendMessage: (text: string) => void;
  createTask: (title: string, description?: string, priority?: 'low' | 'medium' | 'high') => void;
  startListening: () => void;
  stopListening: () => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(aiReducer, initialState);

  const sendMessage = (text: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text, state);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        isUser: false,
        timestamp: new Date(),
        type: aiResponse.type
      };
      dispatch({ type: 'ADD_MESSAGE', payload: aiMessage });

      // Handle task creation if needed
      if (aiResponse.task) {
        dispatch({ type: 'ADD_TASK', payload: aiResponse.task });
      }
    }, 1000 + Math.random() * 1000);
  };

  const createTask = (title: string, description = '', priority: 'low' | 'medium' | 'high' = 'medium') => {
    const task: Task = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      priority,
      category: 'General',
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_TASK', payload: task });
  };

  const startListening = () => {
    dispatch({ type: 'SET_LISTENING', payload: true });
    // Simulate voice recognition
    setTimeout(() => {
      dispatch({ type: 'SET_LISTENING', payload: false });
    }, 3000);
  };

  const stopListening = () => {
    dispatch({ type: 'SET_LISTENING', payload: false });
  };

  return (
    <AIContext.Provider value={{ state, dispatch, sendMessage, createTask, startListening, stopListening }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

function generateAIResponse(input: string, state: AIState): { text: string; type?: string; task?: Task } {
  const lowerInput = input.toLowerCase();

  // Task creation patterns
  if (lowerInput.includes('remind me') || lowerInput.includes('create task') || lowerInput.includes('add task')) {
    const taskTitle = input.replace(/remind me to|create task|add task/i, '').trim();
    const task: Task = {
      id: Date.now().toString(),
      title: taskTitle || 'New Task',
      description: '',
      completed: false,
      priority: 'medium',
      category: 'AI Generated',
      createdAt: new Date().toISOString()
    };

    return {
      text: `I've created a task for you: "${task.title}". I'll make sure you don't forget!`,
      type: 'task',
      task
    };
  }

  // Scheduling patterns
  if (lowerInput.includes('schedule') || lowerInput.includes('meeting')) {
    return {
      text: "I'd be happy to help you schedule that! Let me check your calendar for available slots. When would you prefer to schedule this?",
      type: 'suggestion'
    };
  }

  // Email patterns
  if (lowerInput.includes('email') || lowerInput.includes('message')) {
    return {
      text: "I can help you manage your emails! I've analyzed your inbox and found 12 important messages that need your attention. Would you like me to prioritize them?",
      type: 'suggestion'
    };
  }

  // Productivity tips
  if (lowerInput.includes('productive') || lowerInput.includes('focus')) {
    return {
      text: "Based on your patterns, you're most productive between 9-11 AM. I recommend scheduling your most important tasks during this time. Would you like me to reorganize your task list?",
      type: 'suggestion'
    };
  }

  // Default responses
  const responses = [
    "I'm here to help you stay organized and productive! What can I assist you with today?",
    "That's an interesting request! I can help you automate that task. Let me break it down for you.",
    "I've learned from your preferences and can suggest the most efficient approach for this.",
    "Let me use my AI capabilities to find the best solution for you!",
    "I'm constantly learning from your habits to provide better assistance. How can I help optimize your workflow?"
  ];

  return {
    text: responses[Math.floor(Math.random() * responses.length)],
    type: 'text'
  };
}