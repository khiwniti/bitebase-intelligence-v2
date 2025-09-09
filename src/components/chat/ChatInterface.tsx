'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import AIStatus, { AIStatusType } from './AIStatus';
import ToolCalling, { ToolCall } from './ToolCalling';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  TrendingUp, 
  ChefHat, 
  MapPin,
  DollarSign,
  FileText,
  Lightbulb,
  Download,
  Share,
  Bookmark,
  RotateCcw,
  Mic,
  Paperclip,
  Smile
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'analysis' | 'report';
  metadata?: {
    category?: string;
    confidence?: number;
    suggestions?: string[];
    toolCalls?: ToolCall[];
    reportId?: string;
  };
}

interface ChatInterfaceProps {
  onAnalysisRequest?: (type: string, data: any) => void;
  onReportGenerated?: (report: any) => void;
  className?: string;
}

const ChatInterface = ({ 
  onAnalysisRequest = () => {}, 
  onReportGenerated = () => {},
  className = ''
}: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your AI restaurant consultant powered by advanced market intelligence. I can help you with comprehensive market research, menu optimization, competitor analysis, and financial planning. What aspect of your restaurant business would you like to explore today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [aiStatus, setAiStatus] = useState<AIStatusType>('online');
  const [currentTools, setCurrentTools] = useState<ToolCall[]>([]);
  const [currentTool, setCurrentTool] = useState<string>('');
  const [processingStep, setProcessingStep] = useState<string>('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: TrendingUp, label: 'Market Trends', category: 'market', description: 'Analyze current market opportunities' },
    { icon: ChefHat, label: 'Menu Analysis', category: 'menu', description: 'Optimize pricing and profitability' },
    { icon: MapPin, label: 'Location Intel', category: 'location', description: 'Evaluate location potential' },
    { icon: DollarSign, label: 'Cost Planning', category: 'cost', description: 'Calculate startup and operational costs' },
  ];

  const sampleQuestions = [
    "What's the ROI potential for a plant-based restaurant in my area?",
    "Analyze the competitive landscape for coffee shops downtown",
    "Help me optimize my Italian menu for maximum profit margins",
    "What are the startup costs for a 2,000 sq ft fast-casual restaurant?",
    "Which location would be better: mall food court or street-level?",
    "Create a comprehensive market entry strategy for Asian fusion"
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const simulateToolCalls = (category: string): ToolCall[] => {
    const toolSets = {
      market: [
        { id: '1', name: 'market-analysis', description: 'Analyzing market trends and opportunities', status: 'running' as const, progress: 0 },
        { id: '2', name: 'demographic-data', description: 'Gathering demographic insights', status: 'pending' as const },
        { id: '3', name: 'competitor-search', description: 'Identifying key competitors', status: 'pending' as const }
      ],
      menu: [
        { id: '1', name: 'menu-optimizer', description: 'Analyzing menu profitability', status: 'running' as const, progress: 0 },
        { id: '2', name: 'cost-calculator', description: 'Calculating ingredient costs', status: 'pending' as const }
      ],
      location: [
        { id: '1', name: 'location-analyzer', description: 'Evaluating location metrics', status: 'running' as const, progress: 0 },
        { id: '2', name: 'demographic-data', description: 'Analyzing foot traffic patterns', status: 'pending' as const }
      ],
      cost: [
        { id: '1', name: 'cost-calculator', description: 'Computing startup expenses', status: 'running' as const, progress: 0 },
        { id: '2', name: 'database-query', description: 'Fetching equipment pricing data', status: 'pending' as const }
      ]
    };

    return toolSets[category as keyof typeof toolSets] || [];
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Determine category and simulate tool usage
    const category = determineCategory(content);
    const tools = simulateToolCalls(category);
    
    setAiStatus('thinking');
    setCurrentTools(tools);
    
    // Simulate AI processing with tool calls
    setTimeout(() => {
      setAiStatus('tool-calling');
      setCurrentTool('Market Analysis Engine');
      simulateToolProgress(tools, category, content);
    }, 1000);
  };

  const simulateToolProgress = async (tools: ToolCall[], category: string, userInput: string) => {
    const updatedTools = [...tools];
    
    for (let i = 0; i < updatedTools.length; i++) {
      const tool = updatedTools[i];
      tool.status = 'running';
      setCurrentTools([...updatedTools]);
      
      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 20) {
        tool.progress = progress;
        setCurrentTools([...updatedTools]);
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      tool.status = 'completed';
      tool.duration = Math.floor(Math.random() * 2000) + 500;
      tool.result = getToolResult(tool.name);
      setCurrentTools([...updatedTools]);
      
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    // Generate AI response
    setTimeout(() => {
      setAiStatus('processing');
      setProcessingStep('Generating comprehensive analysis...');
      
      setTimeout(() => {
        const aiResponse = generateEnhancedAIResponse(userInput, category, updatedTools);
        setMessages(prev => [...prev, aiResponse]);
        setAiStatus('online');
        setCurrentTools([]);
        setCurrentTool('');
        setProcessingStep('');
        
        // Generate report if applicable
        if (shouldGenerateReport(userInput)) {
          onReportGenerated({
            id: Date.now().toString(),
            title: generateReportTitle(userInput, category),
            type: category,
            summary: aiResponse.content.substring(0, 150) + '...',
            createdAt: new Date()
          });
        }
      }, 2000);
    }, 500);
  };

  const getToolResult = (toolName: string): string => {
    const results = {
      'market-analysis': 'Found 15% growth opportunity in target segment',
      'competitor-search': 'Identified 8 direct competitors within 2-mile radius',
      'menu-optimizer': 'Optimal profit margin: 68% for signature items',
      'cost-calculator': 'Estimated startup cost: $485,000',
      'location-analyzer': 'Location score: 8.5/10 based on traffic and demographics',
      'demographic-data': 'Target demographic: 25-45, household income $65k+',
      'database-query': 'Retrieved current market pricing data'
    };
    return results[toolName as keyof typeof results] || 'Analysis completed successfully';
  };

  const determineCategory = (input: string): string => {
    const keywords = {
      market: ['market', 'trend', 'opportunity', 'industry', 'growth', 'demand'],
      menu: ['menu', 'pricing', 'profit', 'margin', 'dish', 'food', 'recipe'],
      location: ['location', 'area', 'neighborhood', 'traffic', 'demographic', 'rent'],
      cost: ['cost', 'expense', 'budget', 'startup', 'investment', 'financial']
    };

    const inputLower = input.toLowerCase();
    
    for (const [category, words] of Object.entries(keywords)) {
      if (words.some(word => inputLower.includes(word))) {
        return category;
      }
    }
    
    return 'market'; // default
  };

  const generateEnhancedAIResponse = (userInput: string, category: string, tools: ToolCall[]): Message => {
    const responses = {
      market: "Based on my comprehensive market analysis using real-time data, I've identified several key opportunities in your target market. The restaurant industry in your area is experiencing 12% annual growth, with particular strength in health-conscious and fast-casual segments. My analysis shows optimal positioning strategies and untapped market segments that could drive significant revenue growth.",
      menu: "I've completed a detailed profitability analysis of your menu concept. Using advanced pricing algorithms and competitor benchmarking, I've identified optimization opportunities that could increase your profit margins by 18-25%. The analysis includes ingredient cost optimization, portion sizing recommendations, and strategic pricing for maximum customer appeal and profitability.",
      location: "My location intelligence analysis has evaluated multiple factors including foot traffic patterns, demographic alignment, competitor density, and accessibility metrics. The data reveals strong potential for your concept, with a location viability score of 8.5/10. I've also identified specific site characteristics that will maximize your success probability.",
      cost: "I've generated a comprehensive financial model for your restaurant concept. The analysis includes detailed startup cost breakdowns, operational expense projections, and ROI scenarios. Based on current market conditions and your specific requirements, I project a total initial investment of $485,000 with break-even achievable in 14-16 months under optimal conditions."
    };

    return {
      id: Date.now().toString(),
      content: responses[category as keyof typeof responses] || "I've analyzed your request using multiple data sources and AI tools. The insights reveal actionable opportunities for your restaurant business. Would you like me to dive deeper into any specific aspect or generate a detailed report?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'analysis',
      metadata: {
        category,
        confidence: 0.94,
        toolCalls: tools,
        suggestions: [
          "Generate detailed PDF report",
          "Explore specific recommendations",
          "Compare with industry benchmarks",
          "Create action plan"
        ]
      }
    };
  };

  const shouldGenerateReport = (input: string): boolean => {
    const reportTriggers = ['analysis', 'report', 'comprehensive', 'detailed', 'study'];
    return reportTriggers.some(trigger => input.toLowerCase().includes(trigger));
  };

  const generateReportTitle = (input: string, category: string): string => {
    const titles = {
      market: 'Market Analysis Report',
      menu: 'Menu Optimization Study',
      location: 'Location Feasibility Analysis',
      cost: 'Financial Planning Report'
    };
    return titles[category as keyof typeof titles] || 'Business Analysis Report';
  };

  const handleQuickAction = (category: string) => {
    const actionMessages = {
      market: "Provide a comprehensive market analysis for my restaurant concept including trends, opportunities, and competitive landscape",
      menu: "Analyze my menu concept and provide optimization recommendations for pricing, profitability, and customer appeal",
      location: "Evaluate potential locations for my restaurant and provide detailed insights on demographics, traffic, and viability",
      cost: "Create a detailed financial analysis including startup costs, operational expenses, and ROI projections for my restaurant"
    };
    
    handleSendMessage(actionMessages[category as keyof typeof actionMessages]);
    onAnalysisRequest(category, {});
  };

  const handleSampleQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className={`flex flex-col h-full bg-background ${className}`}>
      {/* Enhanced Chat Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10 ring-2 ring-primary/20">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-consultant" alt="AI Assistant" />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                <Bot className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background flex items-center justify-center">
              <Sparkles className="h-2 w-2 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">RestaurantAI Consultant</h3>
            <AIStatus 
              status={aiStatus} 
              currentTool={currentTool}
              processingStep={processingStep}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-blue-200">
            <Lightbulb className="h-3 w-3 mr-1" />
            AI Powered
          </Badge>
          <Button variant="ghost" size="sm">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tool Calling Display */}
      {currentTools.length > 0 && (
        <div className="p-4 border-b">
          <ToolCalling tools={currentTools} />
        </div>
      )}

      {/* Quick Actions */}
      <div className="p-4 border-b bg-muted/30">
        <p className="text-sm font-medium mb-3 text-foreground">AI-Powered Analysis Tools</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {quickActions.map((action) => (
            <Button
              key={action.category}
              variant="outline"
              size="sm"
              className="h-auto p-3 flex flex-col items-center gap-2 hover:bg-primary/5 hover:border-primary/20 transition-all"
              onClick={() => handleQuickAction(action.category)}
            >
              <action.icon className="h-4 w-4 text-primary" />
              <div className="text-center">
                <span className="text-xs font-medium">{action.label}</span>
                <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.sender === 'ai' && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=ai-consultant" alt="AI" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[85%] ${message.sender === 'user' ? 'order-1' : ''}`}>
                <Card className={`${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground border-primary/20' 
                    : 'bg-card border-border/50 shadow-sm'
                }`}>
                  <CardContent className="p-4">
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    
                    {message.metadata?.suggestions && (
                      <div className="mt-4 pt-3 border-t border-border/50">
                        <p className="text-xs font-medium mb-2 opacity-80">Recommended actions:</p>
                        <div className="flex flex-wrap gap-2">
                          {message.metadata.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="secondary"
                              size="sm"
                              className="h-7 px-3 text-xs hover:bg-primary/10"
                              onClick={() => handleSendMessage(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xs opacity-60">
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                      <div className="flex items-center gap-2">
                        {message.metadata?.confidence && (
                          <Badge variant="outline" className="text-xs border-border/50">
                            {Math.round(message.metadata.confidence * 100)}% confidence
                          </Badge>
                        )}
                        {message.sender === 'ai' && message.type === 'analysis' && (
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" className="h-6 px-2">
                              <Bookmark className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 px-2">
                              <Download className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 px-2">
                              <Share className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {message.sender === 'user' && (
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" alt="User" />
                  <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-500 text-white">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Sample Questions */}
      {messages.length <= 1 && (
        <div className="p-4 border-t bg-muted/30">
          <p className="text-sm font-medium mb-3 text-foreground">Try these advanced queries:</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {sampleQuestions.map((question, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="h-auto p-3 text-left justify-start text-xs hover:bg-primary/5 border border-border/50"
                onClick={() => handleSampleQuestion(question)}
              >
                <FileText className="h-3 w-3 mr-2 flex-shrink-0 text-primary" />
                <span className="line-clamp-2">{question}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Input Area */}
      <div className="p-4 border-t bg-card">
        <div className="flex gap-2 items-end">
          <div className="flex-1 space-y-2">
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Mic className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Smile className="h-4 w-4" />
              </Button>
            </div>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about market opportunities, menu optimization, competitor analysis, financial planning..."
              className="min-h-[40px] resize-none"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }
              }}
            />
          </div>
          <Button 
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || aiStatus !== 'online'}
            size="icon"
            className="h-10 w-10 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          AI-powered restaurant consulting • Press Enter to send • {aiStatus === 'online' ? 'Ready' : 'Processing...'}
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;