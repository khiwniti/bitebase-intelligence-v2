"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Utensils,
} from "lucide-react";

interface MenuAnalyticsProps {
  menuData?: {
    profitability: number;
    costBreakdown: {
      ingredients: number;
      labor: number;
      overhead: number;
    };
    pricingRecommendations: Array<{
      itemId: string;
      itemName: string;
      currentPrice: number;
      recommendedPrice: number;
      reason: string;
    }>;
    competitiveInsights: Array<{
      category: string;
      status: "ahead" | "behind" | "on-par";
      message: string;
    }>;
  };
}

const MenuAnalytics = ({ menuData = defaultMenuData }: MenuAnalyticsProps) => {
  return (
    <div className="w-full h-full bg-background p-4 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Menu Analytics</h2>

      <Tabs defaultValue="profitability" className="w-full">
        <TabsList className="grid grid-cols-3 mb-4">
          <TabsTrigger value="profitability">Profitability</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="competitive">Competitive</TabsTrigger>
        </TabsList>

        <TabsContent value="profitability" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex justify-between items-center">
                <span>Projected Profitability</span>
                <Badge
                  variant={
                    menuData.profitability >= 25 ? "default" : "destructive"
                  }
                >
                  {menuData.profitability}% Margin
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={menuData.profitability} className="h-2 mb-2" />
              <div className="text-sm text-muted-foreground">
                {menuData.profitability >= 25 ? (
                  <span className="flex items-center text-green-500">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    Healthy profit margin
                  </span>
                ) : (
                  <span className="flex items-center text-red-500">
                    <ArrowDownRight className="h-4 w-4 mr-1" />
                    Below industry average
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Ingredients</span>
                  <span className="text-sm font-medium">
                    {menuData.costBreakdown.ingredients}%
                  </span>
                </div>
                <Progress
                  value={menuData.costBreakdown.ingredients}
                  className="h-1"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Labor</span>
                  <span className="text-sm font-medium">
                    {menuData.costBreakdown.labor}%
                  </span>
                </div>
                <Progress
                  value={menuData.costBreakdown.labor}
                  className="h-1"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Overhead</span>
                  <span className="text-sm font-medium">
                    {menuData.costBreakdown.overhead}%
                  </span>
                </div>
                <Progress
                  value={menuData.costBreakdown.overhead}
                  className="h-1"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Pricing Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {menuData.pricingRecommendations.map((item) => (
                  <div key={item.itemId} className="pb-3 last:pb-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium">{item.itemName}</span>
                      <div className="flex items-center">
                        <span className="text-muted-foreground line-through mr-2">
                          ${item.currentPrice.toFixed(2)}
                        </span>
                        <span className="text-green-500 font-medium flex items-center">
                          <DollarSign className="h-3 w-3 mr-0.5" />
                          {item.recommendedPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {item.reason}
                    </p>
                    {item !==
                      menuData.pricingRecommendations[
                        menuData.pricingRecommendations.length - 1
                      ] && <Separator className="mt-3" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitive" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Competitive Positioning</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {menuData.competitiveInsights.map((insight, index) => (
                  <div key={index} className="pb-3 last:pb-0">
                    <div className="flex items-center mb-1">
                      <Badge
                        variant={
                          insight.status === "ahead"
                            ? "default"
                            : insight.status === "behind"
                              ? "destructive"
                              : "outline"
                        }
                        className="mr-2"
                      >
                        {insight.category}
                      </Badge>
                      {insight.status === "ahead" && (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      )}
                      {insight.status === "behind" && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      {insight.status === "on-par" && (
                        <Utensils className="h-4 w-4 text-amber-500" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {insight.message}
                    </p>
                    {index !== menuData.competitiveInsights.length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Default mock data for the component
const defaultMenuData = {
  profitability: 28,
  costBreakdown: {
    ingredients: 32,
    labor: 28,
    overhead: 12,
  },
  pricingRecommendations: [
    {
      itemId: "item1",
      itemName: "Signature Burger",
      currentPrice: 12.99,
      recommendedPrice: 14.99,
      reason:
        "Competitors charge 15-18% more for similar items with lower quality ingredients.",
    },
    {
      itemId: "item2",
      itemName: "Truffle Fries",
      currentPrice: 8.99,
      recommendedPrice: 9.99,
      reason:
        "High demand item with premium ingredients justifies higher price point.",
    },
    {
      itemId: "item3",
      itemName: "Seasonal Salad",
      currentPrice: 11.99,
      recommendedPrice: 10.99,
      reason:
        "Slightly overpriced compared to market; lowering price may increase order frequency.",
    },
  ],
  competitiveInsights: [
    {
      category: "Appetizers",
      status: "ahead",
      message:
        "Your appetizer selection offers more variety and better value than 80% of competitors.",
    },
    {
      category: "Beverages",
      status: "behind",
      message:
        "Limited drink options compared to competitors. Consider adding craft cocktails or specialty coffees.",
    },
    {
      category: "Main Courses",
      status: "on-par",
      message:
        "Your entrée pricing and variety is comparable to the local market, with slightly better quality ingredients.",
    },
  ],
};

export default MenuAnalytics;
