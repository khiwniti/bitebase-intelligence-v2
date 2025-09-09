"use client";

import React, { useState } from "react";
import {
  Search,
  MapPin,
  Filter,
  Download,
  ChevronDown,
  ChevronUp,
  Star,
  DollarSign,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Competitor {
  id: string;
  name: string;
  distance: string;
  rating: number;
  priceRange: number;
  cuisine: string;
  topDishes: string[];
  averagePrice: string;
  sentiment: {
    positive: number;
    neutral: number;
    negative: number;
  };
  address: string;
  image: string;
}

const CompetitorAnalysisTool = () => {
  const [searchRadius, setSearchRadius] = useState<number>(5);
  const [searchLocation, setSearchLocation] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("map");
  const [selectedCompetitor, setSelectedCompetitor] = useState<string | null>(
    null,
  );

  // Mock data for competitors
  const mockCompetitors: Competitor[] = [
    {
      id: "1",
      name: "Café Deluxe",
      distance: "0.3 miles",
      rating: 4.5,
      priceRange: 2,
      cuisine: "Café",
      topDishes: ["Avocado Toast", "Cappuccino", "Breakfast Burrito"],
      averagePrice: "$12.50",
      sentiment: { positive: 75, neutral: 15, negative: 10 },
      address: "123 Main St, Anytown",
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80",
    },
    {
      id: "2",
      name: "Bistro Nouveau",
      distance: "0.7 miles",
      rating: 4.2,
      priceRange: 3,
      cuisine: "French",
      topDishes: ["Croque Monsieur", "French Onion Soup", "Quiche Lorraine"],
      averagePrice: "$18.75",
      sentiment: { positive: 68, neutral: 22, negative: 10 },
      address: "456 Oak Ave, Anytown",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    },
    {
      id: "3",
      name: "Green Garden",
      distance: "1.2 miles",
      rating: 4.7,
      priceRange: 2,
      cuisine: "Vegetarian",
      topDishes: ["Buddha Bowl", "Falafel Wrap", "Smoothie Bowl"],
      averagePrice: "$14.25",
      sentiment: { positive: 82, neutral: 12, negative: 6 },
      address: "789 Pine St, Anytown",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    },
  ];

  const renderPriceRange = (range: number) => {
    return Array(range)
      .fill(0)
      .map((_, i) => (
        <DollarSign key={i} className="h-4 w-4 inline-block text-green-600" />
      ));
  };

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 inline-block ${i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
        />
      ));
  };

  const handleCompetitorClick = (id: string) => {
    setSelectedCompetitor(id === selectedCompetitor ? null : id);
  };

  const handleRadiusChange = (value: number[]) => {
    setSearchRadius(value[0]);
  };

  return (
    <div className="bg-background w-full h-full p-6">
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Competitor Analysis Tool</h1>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> Export Report
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Define Search Area</CardTitle>
            <CardDescription>
              Set location and radius to find nearby competitors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter address or zip code"
                    className="pl-10"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">
                  Search Radius: {searchRadius} miles
                </label>
                <Slider
                  defaultValue={[5]}
                  max={10}
                  min={1}
                  step={0.5}
                  onValueChange={handleRadiusChange}
                />
              </div>
              <div className="flex items-end">
                <Button>
                  <Search className="h-4 w-4 mr-2" /> Search Area
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs
          defaultValue="map"
          onValueChange={setActiveTab}
          className="w-full"
        >
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="map">Map View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by cuisine" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cuisines</SelectItem>
                  <SelectItem value="cafe">Café</SelectItem>
                  <SelectItem value="french">French</SelectItem>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" /> More Filters
              </Button>
            </div>
          </div>

          <TabsContent value="map" className="w-full">
            <Card>
              <CardContent className="p-0">
                <div className="bg-slate-200 h-[400px] w-full flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 mx-auto text-primary" />
                    <p className="mt-2 text-muted-foreground">
                      Interactive map will display here with competitor
                      locations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="list" className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockCompetitors.map((competitor) => (
                <Card key={competitor.id} className="overflow-hidden">
                  <div className="h-40 overflow-hidden">
                    <img
                      src={competitor.image}
                      alt={competitor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>{competitor.name}</CardTitle>
                      <Badge>{competitor.distance}</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div>{renderStars(competitor.rating)}</div>
                      <span className="text-sm text-muted-foreground">
                        {competitor.rating}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Badge variant="outline">{competitor.cuisine}</Badge>
                        <span className="ml-2">
                          {renderPriceRange(competitor.priceRange)}
                        </span>
                      </div>
                      <span className="text-sm font-medium">
                        Avg: {competitor.averagePrice}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      Top dishes:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {competitor.topDishes.map((dish) => (
                        <Badge key={dish} variant="secondary">
                          {dish}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCompetitorClick(competitor.id)}
                    >
                      {selectedCompetitor === competitor.id ? (
                        <>
                          <ChevronUp className="h-4 w-4 mr-1" /> Less Details
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4 mr-1" /> More Details
                        </>
                      )}
                    </Button>
                    <Button size="sm">View Menu</Button>
                  </CardFooter>
                  {selectedCompetitor === competitor.id && (
                    <div className="px-6 pb-4">
                      <div className="text-sm space-y-2">
                        <p className="font-medium">Address:</p>
                        <p className="text-muted-foreground">
                          {competitor.address}
                        </p>
                        <p className="font-medium mt-2">Customer Sentiment:</p>
                        <div className="flex gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{
                                width: `${competitor.sentiment.positive}%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-xs text-green-600">
                            {competitor.sentiment.positive}%
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="w-full">
            <Card>
              <CardHeader>
                <CardTitle>Competitor Comparison</CardTitle>
                <CardDescription>
                  Compare key metrics across competitors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Restaurant</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Price Range</TableHead>
                      <TableHead>Avg. Price</TableHead>
                      <TableHead>Positive Sentiment</TableHead>
                      <TableHead>Distance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCompetitors.map((competitor) => (
                      <TableRow key={competitor.id}>
                        <TableCell className="font-medium">
                          {competitor.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {renderStars(competitor.rating)}
                            <span className="ml-2">{competitor.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {renderPriceRange(competitor.priceRange)}
                        </TableCell>
                        <TableCell>{competitor.averagePrice}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{
                                  width: `${competitor.sentiment.positive}%`,
                                }}
                              ></div>
                            </div>
                            <span>{competitor.sentiment.positive}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{competitor.distance}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sentiment" className="w-full">
            <Card>
              <CardHeader>
                <CardTitle>Customer Sentiment Analysis</CardTitle>
                <CardDescription>
                  Review sentiment breakdown for nearby competitors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockCompetitors.map((competitor) => (
                    <div key={competitor.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium">{competitor.name}</h3>
                        <span className="text-sm text-muted-foreground">
                          {competitor.distance}
                        </span>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Positive</span>
                            <span>{competitor.sentiment.positive}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{
                                width: `${competitor.sentiment.positive}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Neutral</span>
                            <span>{competitor.sentiment.neutral}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{
                                width: `${competitor.sentiment.neutral}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Negative</span>
                            <span>{competitor.sentiment.negative}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full">
                            <div
                              className="bg-red-500 h-2 rounded-full"
                              style={{
                                width: `${competitor.sentiment.negative}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" /> Export Sentiment Report
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CompetitorAnalysisTool;
