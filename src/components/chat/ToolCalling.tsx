'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  BarChart3, 
  Calculator, 
  ChefHat, 
  MapPin, 
  Users, 
  FileText, 
  Database,
  Zap,
  CheckCircle,
  Loader2
} from 'lucide-react';

export interface ToolCall {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  progress?: number;
  description: string;
  result?: string;
  duration?: number;
}

interface ToolCallingProps {
  tools: ToolCall[];
  className?: string;
}

const ToolCalling = ({ tools = [], className = '' }: ToolCallingProps) => {
  const getToolIcon = (toolName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'market-analysis': <BarChart3 className="h-4 w-4" />,
      'competitor-search': <Search className="h-4 w-4" />,
      'menu-optimizer': <ChefHat className="h-4 w-4" />,
      'cost-calculator': <Calculator className="h-4 w-4" />,
      'location-analyzer': <MapPin className="h-4 w-4" />,
      'demographic-data': <Users className="h-4 w-4" />,
      'report-generator': <FileText className="h-4 w-4" />,
      'database-query': <Database className="h-4 w-4" />,
    };
    
    return iconMap[toolName] || <Zap className="h-4 w-4" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'running':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'error':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <div className="w-3 h-3 rounded-full bg-gray-400" />;
      case 'running':
        return <Loader2 className="h-3 w-3 animate-spin text-blue-500" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3 text-green-500" />;
      case 'error':
        return <div className="w-3 h-3 rounded-full bg-red-500" />;
      default:
        return <div className="w-3 h-3 rounded-full bg-gray-400" />;
    }
  };

  if (tools.length === 0) {
    return null;
  }

  return (
    <Card className={`bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="h-4 w-4 text-purple-600" />
          <span className="text-sm font-medium text-purple-700">AI Tools Active</span>
          <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
            {tools.filter(t => t.status === 'completed').length}/{tools.length} completed
          </Badge>
        </div>
        
        <div className="space-y-3">
          {tools.map((tool) => (
            <div key={tool.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getToolIcon(tool.name)}
                  <span className="text-sm font-medium">{tool.description}</span>
                  {getStatusIcon(tool.status)}
                </div>
                {tool.duration && tool.status === 'completed' && (
                  <span className="text-xs text-muted-foreground">
                    {tool.duration}ms
                  </span>
                )}
              </div>
              
              {tool.status === 'running' && tool.progress !== undefined && (
                <Progress value={tool.progress} className="h-1" />
              )}
              
              {tool.result && tool.status === 'completed' && (
                <div className="text-xs text-muted-foreground bg-white/50 rounded p-2 border">
                  {tool.result}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ToolCalling;