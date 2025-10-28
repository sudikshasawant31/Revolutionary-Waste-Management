"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Award,
  Coins,
  Trophy,
  TrendingUp,
  Gift,
  Star,
  Recycle,
  Leaf,
  BookOpen,
  MessageSquare,
  QrCode,
  Smartphone,
  Target,
  Clock,
} from "lucide-react"
import Link from "next/link"
import { SustainabilityMonitoring } from "@/components/sustainability-monitoring"

// Mock data
const userStats = {
  name: "Priya Sharma",
  greenCoins: 1250,
  rank: 15,
  totalDisposals: 89,
  streakDays: 12,
  level: "Eco Warrior",
}

const recentActivity = [
  { id: 1, type: "disposal", location: "Park Street Bin", points: 15, time: "2 hours ago", wasteType: "Wet Waste" },
  { id: 2, type: "disposal", location: "Mall Road Bin", points: 10, time: "1 day ago", wasteType: "Dry Waste" },
  { id: 3, type: "bonus", location: "Proper Segregation", points: 25, time: "2 days ago", wasteType: "Bonus" },
  { id: 4, type: "disposal", location: "School Gate Bin", points: 15, time: "3 days ago", wasteType: "Wet Waste" },
]

const leaderboard = [
  { rank: 1, name: "Amit Kumar", points: 2150, avatar: "AK" },
  { rank: 2, name: "Sneha Patel", points: 1980, avatar: "SP" },
  { rank: 3, name: "Raj Mehta", points: 1875, avatar: "RM" },
  { rank: 4, name: "Maya Singh", points: 1650, avatar: "MS" },
  { rank: 5, name: "Priya Sharma", points: 1250, avatar: "PS", isCurrentUser: true },
]

const rewards = [
  { id: 1, title: "Coffee Voucher", partner: "Cafe Coffee Day", points: 500, image: "☕", available: true },
  { id: 2, title: "Movie Ticket", partner: "PVR Cinemas", points: 800, image: "🎬", available: true },
  { id: 3, title: "Plant Sapling", partner: "Green Earth NGO", points: 300, image: "🌱", available: true },
  { id: 4, title: "Book Voucher", partner: "Crossword", points: 600, image: "📚", available: false },
  { id: 5, title: "Grocery Discount", partner: "Big Bazaar", points: 1000, image: "🛒", available: true },
  { id: 6, title: "Eco Bag", partner: "EcoStore", points: 400, image: "👜", available: true },
]

const educationalContent = [
  { id: 1, title: "Understanding Plastic Categories", category: "Recycling", readTime: "5 min", image: "♻️" },
  { id: 2, title: "Composting at Home", category: "Organic Waste", readTime: "8 min", image: "🌱" },
  { id: 3, title: "E-Waste Disposal Guidelines", category: "Electronics", readTime: "6 min", image: "📱" },
  { id: 4, title: "Reducing Food Waste", category: "Kitchen Tips", readTime: "4 min", image: "🍽️" },
]

export default function CitizenPortal() {
  const [selectedTab, setSelectedTab] = useState("dashboard")

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">SmartBin Citizen</span>
          </Link>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
              <Coins className="w-4 h-4 text-green-600" />
              <span className="font-medium text-green-800">{userStats.greenCoins}</span>
            </div>
            <Avatar>
              <AvatarFallback className="bg-blue-600 text-white">PS</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userStats.name}! 👋</h1>
          <p className="text-gray-600">Continue your journey towards a cleaner environment</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="sustainability"> Sustainability</TabsTrigger>
            <TabsTrigger value="education">Learn</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">GreenCoins</CardTitle>
                  <Coins className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.greenCoins}</div>
                  <p className="text-xs opacity-80">+45 from last week</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rank</CardTitle>
                  <Trophy className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">#{userStats.rank}</div>
                  <p className="text-xs opacity-80">in your area</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Disposals</CardTitle>
                  <Recycle className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.totalDisposals}</div>
                  <p className="text-xs opacity-80">total this month</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Streak</CardTitle>
                  <Target className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.streakDays}</div>
                  <p className="text-xs opacity-80">days in a row</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* QR Scanner */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <QrCode className="w-5 h-5 mr-2 text-green-600" />
                    Quick Disposal
                  </CardTitle>
                  <CardDescription>Scan QR code to dispose waste and earn points</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="bg-gray-100 rounded-lg p-8 mb-4">
                    <QrCode className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">Point camera at bin QR code</p>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Open Scanner
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-blue-600" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              activity.type === "disposal" ? "bg-green-100" : "bg-yellow-100"
                            }`}
                          >
                            {activity.type === "disposal" ? (
                              <Recycle className="w-5 h-5 text-green-600" />
                            ) : (
                              <Star className="w-5 h-5 text-yellow-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{activity.location}</p>
                            <p className="text-xs text-gray-500">
                              {activity.wasteType} • {activity.time}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">+{activity.points}</p>
                          <p className="text-xs text-gray-500">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Level Progress</span>
                      <span className="text-sm text-gray-500">75%</span>
                    </div>
                    <Progress value={75} className="mb-2" />
                    <p className="text-xs text-gray-500">250 points to next level</p>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Monthly Goal</span>
                      <span className="text-sm text-gray-500">89/100</span>
                    </div>
                    <Progress value={89} className="mb-2" />
                    <p className="text-xs text-gray-500">11 more disposals to reach goal</p>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Streak Bonus</span>
                      <span className="text-sm text-gray-500">12/30</span>
                    </div>
                    <Progress value={40} className="mb-2" />
                    <p className="text-xs text-gray-500">18 days for mega bonus</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards */}
          <TabsContent value="rewards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Gift className="w-5 h-5 mr-2 text-green-600" />
                    Available Rewards
                  </div>
                  <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
                    <Coins className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-800">{userStats.greenCoins} coins</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rewards.map((reward) => (
                    <Card key={reward.id} className={`${!reward.available ? "opacity-50" : ""}`}>
                      <CardContent className="p-6 text-center">
                        <div className="text-4xl mb-4">{reward.image}</div>
                        <h3 className="font-semibold mb-2">{reward.title}</h3>
                        <p className="text-sm text-gray-600 mb-4">{reward.partner}</p>
                        <div className="flex items-center justify-center space-x-2 mb-4">
                          <Coins className="w-4 h-4 text-green-600" />
                          <span className="font-bold text-green-600">{reward.points}</span>
                        </div>
                        <Button
                          className="w-full"
                          disabled={!reward.available || userStats.greenCoins < reward.points}
                          variant={reward.available && userStats.greenCoins >= reward.points ? "default" : "outline"}
                        >
                          {!reward.available
                            ? "Out of Stock"
                            : userStats.greenCoins < reward.points
                              ? "Insufficient Coins"
                              : "Redeem"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
                  Community Leaderboard
                </CardTitle>
                <CardDescription>Top contributors in your area this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user) => (
                    <div
                      key={user.rank}
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        user.isCurrentUser ? "bg-blue-50 border-2 border-blue-200" : "bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            user.rank === 1
                              ? "bg-yellow-500 text-white"
                              : user.rank === 2
                                ? "bg-gray-400 text-white"
                                : user.rank === 3
                                  ? "bg-orange-500 text-white"
                                  : "bg-gray-200 text-gray-700"
                          }`}
                        >
                          {user.rank}
                        </div>
                        <Avatar>
                          <AvatarFallback
                            className={user.isCurrentUser ? "bg-blue-600 text-white" : "bg-gray-600 text-white"}
                          >
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className={`font-medium ${user.isCurrentUser ? "text-blue-900" : ""}`}>
                            {user.name} {user.isCurrentUser && "(You)"}
                          </p>
                          <p className="text-sm text-gray-500">{user.points} points</p>
                        </div>
                      </div>
                      {user.rank <= 3 && (
                        <Trophy
                          className={`w-5 h-5 ${
                            user.rank === 1 ? "text-yellow-500" : user.rank === 2 ? "text-gray-400" : "text-orange-500"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-purple-600" />
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-medium text-green-900">First Disposal</h3>
                    <p className="text-sm text-green-700">Completed</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <Star className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-medium text-blue-900">Week Streak</h3>
                    <p className="text-sm text-blue-700">Completed</p>
                  </div>
                  <div className="p-4 bg-gray-100 rounded-lg text-center opacity-50">
                    <Trophy className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-500">Top 10</h3>
                    <p className="text-sm text-gray-400">5 more ranks</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sustainability Monitoring */}
          <TabsContent value="sustainability" className="space-y-6">
            <SustainabilityMonitoring />
          </TabsContent>

          {/* Education */}
          <TabsContent value="education" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-indigo-600" />
                  Educational Content
                </CardTitle>
                <CardDescription>Learn about waste management and environmental protection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {educationalContent.map((content) => (
                    <Card key={content.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{content.image}</div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-2">{content.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                              <Badge variant="outline">{content.category}</Badge>
                              <span>{content.readTime}</span>
                            </div>
                            <Button variant="outline" size="sm">
                              Read More
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="w-5 h-5 mr-2 text-green-600" />
                  Quick Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium text-green-900 mb-2">🥬 Wet Waste</h3>
                    <p className="text-sm text-green-700">
                      Food scraps, vegetable peels, and organic matter. Always dispose in the green compartment.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">📄 Dry Waste</h3>
                    <p className="text-sm text-blue-700">
                      Paper, plastic, metal, and glass. Clean and dry before disposal in the blue compartment.
                    </p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h3 className="font-medium text-red-900 mb-2">⚠️ Hazardous Waste</h3>
                    <p className="text-sm text-red-700">
                      Batteries, electronics, and chemicals. Take to special collection centers.
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h3 className="font-medium text-purple-900 mb-2">♻️ Recycling</h3>
                    <p className="text-sm text-purple-700">
                      Clean containers and remove labels. Check recycling symbols for proper sorting.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Avatar className="w-20 h-20 mx-auto mb-4">
                      <AvatarFallback className="bg-blue-600 text-white text-xl">PS</AvatarFallback>
                    </Avatar>
                    <h2 className="text-xl font-bold">{userStats.name}</h2>
                    <Badge className="bg-green-100 text-green-800">{userStats.level}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={userStats.name} />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" defaultValue="priya.sharma@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" defaultValue="+91-9876543210" />
                    </div>
                    <div>
                      <Label htmlFor="area">Area</Label>
                      <Input id="area" defaultValue="Sector 15, Noida" />
                    </div>
                    <Button className="w-full">Update Profile</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Disposal History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Recycle className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">{activity.location}</p>
                            <p className="text-sm text-gray-500">{activity.wasteType}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">+{activity.points}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Feedback Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
                  Feedback & Complaints
                </CardTitle>
                <CardDescription>Help us improve the Smart Bin system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="feedbackType">Type</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option>General Feedback</option>
                    <option>Bin Malfunction</option>
                    <option>App Issue</option>
                    <option>Reward Problem</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="binLocation">Bin Location (if applicable)</Label>
                  <Input id="binLocation" placeholder="e.g., Park Street Bin" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    className="w-full p-2 border rounded-md h-24"
                    placeholder="Describe your feedback or issue..."
                  ></textarea>
                </div>
                <Button className="w-full">Submit Feedback</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
