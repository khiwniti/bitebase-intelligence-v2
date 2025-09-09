'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Download, 
  Search, 
  Calendar, 
  BarChart3, 
  ChefHat, 
  MapPin, 
  DollarSign,
  Clock,
  Star,
  Filter,
  MoreVertical,
  Eye,
  Share
} from 'lucide-react';

export interface Report {
  id: string;
  title: string;
  type: 'market-analysis' | 'menu-optimization' | 'competitor-analysis' | 'cost-calculation' | 'location-study' | 'full-report';
  createdAt: Date;
  summary: string;
  status: 'completed' | 'processing' | 'draft';
  tags: string[];
  isFavorite?: boolean;
  chatSessionId?: string;
  fileSize?: string;
  downloadCount?: number;
}

interface ReportHistoryProps {
  className?: string;
}

const ReportHistory = ({ className = '' }: ReportHistoryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  
  // Mock data - in real app this would come from API/database
  const [reports] = useState<Report[]>([
    {
      id: '1',
      title: 'Downtown Italian Restaurant Market Analysis',
      type: 'market-analysis',
      createdAt: new Date('2024-01-15T10:30:00'),
      summary: 'Comprehensive market analysis for Italian cuisine in downtown area. Shows 15% growth potential with moderate competition.',
      status: 'completed',
      tags: ['Italian', 'Downtown', 'High-traffic'],
      isFavorite: true,
      chatSessionId: 'chat-001',
      fileSize: '2.4 MB',
      downloadCount: 3
    },
    {
      id: '2',
      title: 'Café Menu Pricing Optimization Report',
      type: 'menu-optimization',
      createdAt: new Date('2024-01-14T15:45:00'),
      summary: 'Menu analysis revealing optimal pricing strategy for specialty coffee and pastries. Projected 22% profit increase.',
      status: 'completed',
      tags: ['Coffee', 'Pricing', 'Optimization'],
      isFavorite: false,
      chatSessionId: 'chat-002',
      fileSize: '1.8 MB',
      downloadCount: 1
    },
    {
      id: '3',
      title: 'Fast-Casual Competitor Landscape Study',
      type: 'competitor-analysis',
      createdAt: new Date('2024-01-13T09:15:00'),
      summary: 'Analysis of 12 competing fast-casual restaurants within 2-mile radius. Identified key differentiation opportunities.',
      status: 'completed',
      tags: ['Fast-casual', 'Competition', 'Differentiation'],
      isFavorite: true,
      chatSessionId: 'chat-003',
      fileSize: '3.1 MB',
      downloadCount: 5
    },
    {
      id: '4',
      title: 'Startup Cost Breakdown - Asian Fusion',
      type: 'cost-calculation',
      createdAt: new Date('2024-01-12T14:20:00'),
      summary: 'Detailed financial analysis for 2,500 sq ft Asian fusion restaurant. Total startup cost: $485,000.',
      status: 'completed',
      tags: ['Asian-fusion', 'Startup-costs', 'Financial'],
      isFavorite: false,
      chatSessionId: 'chat-004',
      fileSize: '1.2 MB',
      downloadCount: 2
    },
    {
      id: '5',
      title: 'Location Feasibility - Shopping Mall Food Court',
      type: 'location-study',
      createdAt: new Date('2024-01-11T11:00:00'),
      summary: 'Location analysis for food court space. High foot traffic but premium rent. Break-even in 18 months.',
      status: 'processing',
      tags: ['Mall', 'Food-court', 'High-traffic'],
      isFavorite: false,
      chatSessionId: 'chat-005',
      fileSize: '0.9 MB',
      downloadCount: 0
    }
  ]);

  const getTypeIcon = (type: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'market-analysis': <BarChart3 className="h-4 w-4" />,
      'menu-optimization': <ChefHat className="h-4 w-4" />,
      'competitor-analysis': <Search className="h-4 w-4" />,
      'cost-calculation': <DollarSign className="h-4 w-4" />,
      'location-study': <MapPin className="h-4 w-4" />,
      'full-report': <FileText className="h-4 w-4" />,
    };
    return iconMap[type] || <FileText className="h-4 w-4" />;
  };

  const getTypeColor = (type: string) => {
    const colorMap: { [key: string]: string } = {
      'market-analysis': 'bg-blue-100 text-blue-700',
      'menu-optimization': 'bg-green-100 text-green-700',
      'competitor-analysis': 'bg-purple-100 text-purple-700',
      'cost-calculation': 'bg-yellow-100 text-yellow-700',
      'location-study': 'bg-red-100 text-red-700',
      'full-report': 'bg-gray-100 text-gray-700',
    };
    return colorMap[type] || 'bg-gray-100 text-gray-700';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'processing':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'draft':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === 'all' || report.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  const reportTypes = [
    { value: 'all', label: 'All Reports' },
    { value: 'market-analysis', label: 'Market Analysis' },
    { value: 'menu-optimization', label: 'Menu Optimization' },
    { value: 'competitor-analysis', label: 'Competitor Analysis' },
    { value: 'cost-calculation', label: 'Cost Calculation' },
    { value: 'location-study', label: 'Location Study' },
  ];

  return (
    <Card className={`h-full flex flex-col bg-background ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Report History
          </CardTitle>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {reports.length} reports
          </Badge>
        </div>
        
        {/* Search and Filter */}
        <div className="space-y-3 mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {reportTypes.map((type) => (
              <Button
                key={type.value}
                variant={selectedType === type.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type.value)}
                className="whitespace-nowrap text-xs"
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full px-6">
          <div className="space-y-3 pb-6">
            {filteredReports.map((report, index) => (
              <div key={report.id}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded ${getTypeColor(report.type)}`}>
                            {getTypeIcon(report.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-sm leading-tight line-clamp-1">
                              {report.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getStatusColor(report.status)}`}
                              >
                                {report.status}
                              </Badge>
                              {report.isFavorite && (
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              )}
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Summary */}
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {report.summary}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {report.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                            {tag}
                          </Badge>
                        ))}
                        {report.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs px-2 py-0">
                            +{report.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {report.createdAt.toLocaleDateString()}
                          </div>
                          {report.fileSize && (
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {report.fileSize}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            <Download className="h-3 w-3 mr-1" />
                            Export
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {index < filteredReports.length - 1 && (
                  <Separator className="my-3" />
                )}
              </div>
            ))}
            
            {filteredReports.length === 0 && (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-muted-foreground mb-2">No reports found</h3>
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? 'Try adjusting your search terms' : 'Start a conversation to generate your first report'}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ReportHistory;