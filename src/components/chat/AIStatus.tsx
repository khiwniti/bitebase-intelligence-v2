'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Bot, 
  Zap, 
  Brain, 
  Activity, 
  Wifi, 
  WifiOff,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export type AIStatusType = 'online' | 'thinking' | 'processing' | 'tool-calling' | 'offline' | 'error';

interface AIStatusProps {
  status: AIStatusType;
  currentTool?: string;
  processingStep?: string;
  className?: string;
}

const AIStatus = ({ 
  status = 'online', 
  currentTool, 
  processingStep,
  className = '' 
}: AIStatusProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'online':
        return {
          icon: <Wifi className="h-3 w-3" />,
          label: 'Online',
          color: 'bg-green-500',
          textColor: 'text-green-700',
          bgColor: 'bg-green-50',
          description: 'Ready to assist'
        };
      case 'thinking':
        return {
          icon: <Brain className="h-3 w-3 animate-pulse" />,
          label: 'Thinking',
          color: 'bg-blue-500',
          textColor: 'text-blue-700',
          bgColor: 'bg-blue-50',
          description: 'Processing your request'
        };
      case 'processing':
        return {
          icon: <Loader2 className="h-3 w-3 animate-spin" />,
          label: 'Processing',
          color: 'bg-yellow-500',
          textColor: 'text-yellow-700',
          bgColor: 'bg-yellow-50',
          description: processingStep || 'Analyzing data'
        };
      case 'tool-calling':
        return {
          icon: <Zap className="h-3 w-3 animate-bounce" />,
          label: 'Using Tools',
          color: 'bg-purple-500',
          textColor: 'text-purple-700',
          bgColor: 'bg-purple-50',
          description: currentTool || 'Accessing external tools'
        };
      case 'offline':
        return {
          icon: <WifiOff className="h-3 w-3" />,
          label: 'Offline',
          color: 'bg-gray-500',
          textColor: 'text-gray-700',
          bgColor: 'bg-gray-50',
          description: 'Connection lost'
        };
      case 'error':
        return {
          icon: <AlertCircle className="h-3 w-3" />,
          label: 'Error',
          color: 'bg-red-500',
          textColor: 'text-red-700',
          bgColor: 'bg-red-50',
          description: 'Something went wrong'
        };
      default:
        return {
          icon: <Bot className="h-3 w-3" />,
          label: 'Unknown',
          color: 'bg-gray-500',
          textColor: 'text-gray-700',
          bgColor: 'bg-gray-50',
          description: 'Status unknown'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-2">
        <div className="relative">
          <div className={`w-2 h-2 rounded-full ${config.color}`} />
          {(status === 'thinking' || status === 'processing' || status === 'tool-calling') && (
            <div className={`absolute inset-0 w-2 h-2 rounded-full ${config.color} animate-ping opacity-75`} />
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            {config.icon}
            <span className={`text-xs font-medium ${config.textColor}`}>
              {config.label}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {config.description}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AIStatus;