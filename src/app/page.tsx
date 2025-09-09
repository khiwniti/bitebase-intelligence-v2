'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ChefHat, 
  Bot, 
  Sparkles, 
  MessageSquare, 
  FileText, 
  Settings, 
  HelpCircle,
  Menu,
  X,
  Maximize2,
  Minimize2
} from 'lucide-react';
import ChatInterface from '@/components/chat/ChatInterface';
import ReportHistory from '@/components/chat/ReportHistory';

export default function Home() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chatMaximized, setChatMaximized] = useState(false);

  const handleReportGenerated = (report: any) => {
    console.log('New report generated:', report);
    // In a real app, this would update the report history
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Report History */}
      <div className={`${
        sidebarCollapsed ? 'w-0' : 'w-80 lg:w-96'
      } transition-all duration-300 border-r bg-card/50 backdrop-blur-sm flex flex-col`}>
        {!sidebarCollapsed && (
          <>
            {/* Sidebar Header */}
            <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <ChefHat className="h-6 w-6 text-primary" />
                    <Bot className="h-3 w-3 absolute -top-1 -right-1 text-primary" />
                  </div>
                  <span className="text-lg font-bold text-foreground">RestaurantAI</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSidebarCollapsed(true)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>AI Consultant Active</span>
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Pro
                </Badge>
              </div>
            </div>

            {/* Report History Component */}
            <div className="flex-1 overflow-hidden">
              <ReportHistory />
            </div>

            {/* Sidebar Footer */}
            <div className="p-4 border-t bg-muted/30">
              <div className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Help & Support
                </Button>
              </div>
              
              <Separator className="my-3" />
              
              <div className="text-xs text-muted-foreground text-center">
                <p>RestaurantAI v2.0</p>
                <p>Powered by Advanced ML</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Main Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-background to-muted/30">
          <div className="flex items-center gap-3">
            {sidebarCollapsed && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSidebarCollapsed(false)}
              >
                <Menu className="h-4 w-4" />
              </Button>
            )}
            
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">AI Restaurant Consultant</h1>
            </div>
            
            <Badge variant="outline" className="bg-gradient-to-r from-green-100 to-blue-100 text-green-700 border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
              Live Session
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setChatMaximized(!chatMaximized)}
            >
              {chatMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>Reports auto-saved</span>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className={`flex-1 ${chatMaximized ? 'fixed inset-0 z-50 bg-background' : ''}`}>
          {chatMaximized && (
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-background to-muted/30">
              <h1 className="text-xl font-semibold">AI Restaurant Consultant - Full Screen</h1>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setChatMaximized(false)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>
          )}
          
          <ChatInterface 
            onReportGenerated={handleReportGenerated}
            className="h-full"
          />
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-40">
        <Button 
          size="sm" 
          className="rounded-full shadow-lg bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          New Analysis
        </Button>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-purple-50" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }} />
      </div>
    </div>
  );
}