"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertTriangle,
  MapPin,
  Trash2,
  TrendingUp,
  Users,
  Bell,
  Download,
  Plus,
  Filter,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"
import Link from "next/link"
import { SustainabilityMonitoring } from "@/components/sustainability-monitoring"

// Mock data
const binData = [
  {
    id: "BIN001",
    location: "Park Street",
    wetLevel: 85,
    dryLevel: 72,
    status: "warning",
    lastCollection: "2 hours ago",
    gps: "22.5726, 88.3639",
  },
  {
    id: "BIN002",
    location: "Mall Road",
    wetLevel: 45,
    dryLevel: 38,
    status: "normal",
    lastCollection: "5 hours ago",
    gps: "22.5744, 88.3629",
  },
  {
    id: "BIN003",
    location: "School Gate",
    wetLevel: 95,
    dryLevel: 88,
    status: "critical",
    lastCollection: "8 hours ago",
    gps: "22.5756, 88.3649",
  },
  {
    id: "BIN004",
    location: "Bus Stop",
    wetLevel: 60,
    dryLevel: 55,
    status: "normal",
    lastCollection: "3 hours ago",
    gps: "22.5736, 88.3659",
  },
  {
    id: "BIN005",
    location: "Market Square",
    wetLevel: 78,
    dryLevel: 82,
    status: "warning",
    lastCollection: "4 hours ago",
    gps: "22.5766, 88.3669",
  },
]

const alerts = [
  { id: 1, binId: "BIN003", message: "Bin overflow detected", time: "5 min ago", type: "critical" },
  { id: 2, binId: "BIN001", message: "Bin 85% full", time: "15 min ago", type: "warning" },
  { id: 3, binId: "BIN005", message: "Collection overdue", time: "1 hour ago", type: "warning" },
  { id: 4, binId: "BIN002", message: "Sensor malfunction", time: "2 hours ago", type: "error" },
]

const smsLogs = [
  {
    id: 1,
    binId: "BIN003",
    recipient: "+91-9876543210",
    message: "URGENT: Bin BIN003 at School Gate is overflowing",
    time: "10:30 AM",
    status: "sent",
  },
  {
    id: 2,
    binId: "BIN001",
    recipient: "+91-9876543211",
    message: "Alert: Bin BIN001 at Park Street is 85% full",
    time: "10:15 AM",
    status: "sent",
  },
  {
    id: 3,
    binId: "BIN005",
    recipient: "+91-9876543212",
    message: "Reminder: Collection overdue for BIN005 at Market Square",
    time: "09:45 AM",
    status: "sent",
  },
]

export default function AdminDashboard() {
  const [selectedBin, setSelectedBin] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case "critical":
        return "bg-red-500"
      case "warning":
        return "bg-yellow-500"
      case "normal":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "warning":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Warning
          </Badge>
        )
      case "normal":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Normal
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SmartBin Admin</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bins</CardTitle>
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">247</div>
              <p className="text-xs text-muted-foreground">+12 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">8</div>
              <p className="text-xs text-muted-foreground">3 critical, 5 warnings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">94.2%</div>
              <p className="text-xs text-muted-foreground">+2.1% from yesterday</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,429</div>
              <p className="text-xs text-muted-foreground">+18% from last week</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="monitoring" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="monitoring">Real-time Monitoring</TabsTrigger>
            <TabsTrigger value="alerts">Alerts & SMS</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="management">Bin Management</TabsTrigger>
            <TabsTrigger value="sustainability"> Sustainability</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Real-time Monitoring */}
          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Bin List */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Bin Status Overview
                      <div className="flex items-center space-x-2">
                        <Input placeholder="Search bins..." className="w-48" />
                        <Button variant="outline" size="sm">
                          <Filter className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {binData.map((bin) => (
                        <div
                          key={bin.id}
                          className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                          onClick={() => setSelectedBin(bin)}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(bin.status)}`}></div>
                              <div>
                                <h3 className="font-medium">{bin.id}</h3>
                                <p className="text-sm text-gray-500 flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {bin.location}
                                </p>
                              </div>
                            </div>
                            {getStatusBadge(bin.status)}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Wet Waste</span>
                                <span>{bin.wetLevel}%</span>
                              </div>
                              <Progress value={bin.wetLevel} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Dry Waste</span>
                                <span>{bin.dryLevel}%</span>
                              </div>
                              <Progress value={bin.dryLevel} className="h-2" />
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">Last collection: {bin.lastCollection}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Map View */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Location Map</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <MapPin className="w-12 h-12 mx-auto mb-2" />
                        <p>Interactive Map View</p>
                        <p className="text-sm">GPS tracking of all bins</p>
                      </div>
                    </div>
                    {selectedBin && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-900">Selected: {selectedBin.id}</h4>
                        <p className="text-sm text-blue-700">{selectedBin.location}</p>
                        <p className="text-xs text-blue-600">GPS: {selectedBin.gps}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Alerts & SMS */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              alert.type === "critical"
                                ? "bg-red-500"
                                : alert.type === "warning"
                                  ? "bg-yellow-500"
                                  : "bg-red-400"
                            }`}
                          ></div>
                          <div>
                            <p className="font-medium text-sm">{alert.binId}</p>
                            <p className="text-sm text-gray-600">{alert.message}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">{alert.time}</p>
                          <Button variant="outline" size="sm" className="mt-1 bg-transparent">
                            Resolve
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2 text-blue-500" />
                    SMS Log
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {smsLogs.map((log) => (
                      <div key={log.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{log.binId}</span>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-xs text-gray-500">{log.time}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{log.message}</p>
                        <p className="text-xs text-gray-500">To: {log.recipient}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Waste Collection Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                      <p>Weekly Collection Chart</p>
                      <p className="text-sm">Wet vs Dry waste trends</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="w-5 h-5 mr-2" />
                    Area-wise Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <PieChart className="w-12 h-12 mx-auto mb-2" />
                      <p>Waste Distribution by Area</p>
                      <p className="text-sm">Residential vs Commercial</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Predictive Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-medium text-blue-900">Next Full Bin</h3>
                      <p className="text-2xl font-bold text-blue-600">BIN001</p>
                      <p className="text-sm text-blue-700">Expected in 4 hours</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h3 className="font-medium text-green-900">Peak Collection Time</h3>
                      <p className="text-2xl font-bold text-green-600">2-4 PM</p>
                      <p className="text-sm text-green-700">Based on historical data</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h3 className="font-medium text-purple-900">Weekly Forecast</h3>
                      <p className="text-2xl font-bold text-purple-600">+15%</p>
                      <p className="text-sm text-purple-700">Increase expected</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bin Management */}
          <TabsContent value="management" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Bin Management
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Bin
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <div>
                    <Label htmlFor="binId">Bin ID</Label>
                    <Input id="binId" placeholder="BIN006" />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="Enter location" />
                  </div>
                  <div>
                    <Label htmlFor="gps">GPS Coordinates</Label>
                    <Input id="gps" placeholder="22.5726, 88.3639" />
                  </div>
                </div>

                <div className="border rounded-lg">
                  <div className="grid grid-cols-6 gap-4 p-4 bg-gray-50 font-medium text-sm">
                    <div>Bin ID</div>
                    <div>Location</div>
                    <div>Status</div>
                    <div>Last Collection</div>
                    <div>GPS</div>
                    <div>Actions</div>
                  </div>
                  {binData.map((bin) => (
                    <div key={bin.id} className="grid grid-cols-6 gap-4 p-4 border-t">
                      <div className="font-medium">{bin.id}</div>
                      <div>{bin.location}</div>
                      <div>{getStatusBadge(bin.status)}</div>
                      <div className="text-sm text-gray-600">{bin.lastCollection}</div>
                      <div className="text-sm text-gray-600">{bin.gps}</div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sustainability Monitoring */}
          <TabsContent value="sustainability" className="space-y-6">
            <SustainabilityMonitoring />
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="reportType">Report Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select report type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily Collection Report</SelectItem>
                        <SelectItem value="weekly">Weekly Analytics</SelectItem>
                        <SelectItem value="monthly">Monthly Summary</SelectItem>
                        <SelectItem value="custom">Custom Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input id="startDate" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="endDate">End Date</Label>
                      <Input id="endDate" type="date" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="format">Export Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Weekly Collection Report</p>
                        <p className="text-xs text-gray-500">Generated on Dec 15, 2024</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Monthly Analytics</p>
                        <p className="text-xs text-gray-500">Generated on Dec 1, 2024</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Area Performance Report</p>
                        <p className="text-xs text-gray-500">Generated on Nov 28, 2024</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Alert Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="criticalAlert">Critical Alert Threshold</Label>
                    <Input id="criticalAlert" className="w-20" defaultValue="90" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="warningAlert">Warning Alert Threshold</Label>
                    <Input id="warningAlert" className="w-20" defaultValue="75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="smsEnabled">Enable SMS Alerts</Label>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="emailEnabled">Enable Email Alerts</Label>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="refreshRate">Data Refresh Rate (seconds)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select refresh rate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 seconds</SelectItem>
                        <SelectItem value="60">1 minute</SelectItem>
                        <SelectItem value="300">5 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ist">IST (UTC+5:30)</SelectItem>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">EST (UTC-5)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Save Settings</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
