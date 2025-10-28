"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Thermometer,
  Droplets,
  Zap,
  Battery,
  TrendingUp,
  Leaf,
  Recycle,
  Activity,
  BarChart3,
  AlertCircle,
  CheckCircle,
  Timer,
  FlaskConical,
  Power,
  Sun,
} from "lucide-react"

// Mock data for SCBM monitoring
const scbmData = {
  temperature: 45.2, // Celsius
  humidity: 68.5, // Percentage
  phase: "Active", // Active, Inactive, Ready
  phaseProgress: 65, // Percentage of current phase
  activatorUsage: 85, // ml used today
  maturityLevel: 72, // Percentage
  lastActivatorDose: "2 hours ago",
  estimatedCompletion: "3 days",
  microbialActivity: 94, // Percentage
}

// Mock data for energy recovery
const energyData = {
  currentPower: 2.4, // Watts
  dailyGeneration: 18.7, // Wh
  batteryLevel: 78, // Percentage
  capacitorCharge: 92, // Percentage
  systemEfficiency: 87, // Percentage
  componentsStatus: {
    lcd: { power: 0.3, status: "active" },
    ble: { power: 0.1, status: "active" },
    sensors: { power: 0.8, status: "active" },
    scbm: { power: 1.2, status: "active" },
  },
}

// Historical data for charts
const temperatureHistory = [
  { time: "00:00", temp: 42.1, humidity: 65.2 },
  { time: "04:00", temp: 43.8, humidity: 67.1 },
  { time: "08:00", temp: 45.2, humidity: 68.5 },
  { time: "12:00", temp: 46.7, humidity: 70.2 },
  { time: "16:00", temp: 44.9, humidity: 69.1 },
  { time: "20:00", temp: 43.5, humidity: 67.8 },
]

const energyHistory = [
  { time: "Mon", generated: 16.2, consumed: 14.8 },
  { time: "Tue", generated: 18.1, consumed: 15.2 },
  { time: "Wed", generated: 17.9, consumed: 15.6 },
  { time: "Thu", generated: 19.3, consumed: 16.1 },
  { time: "Fri", generated: 18.7, consumed: 15.9 },
  { time: "Sat", generated: 20.1, consumed: 16.4 },
  { time: "Sun", generated: 18.7, consumed: 15.7 },
]

export function SustainabilityMonitoring() {
  const [realTimeData, setRealTimeData] = useState(scbmData)
  const [energyRealTime, setEnergyRealTime] = useState(energyData)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 0.5,
        humidity: prev.humidity + (Math.random() - 0.5) * 2,
        microbialActivity: Math.max(85, Math.min(100, prev.microbialActivity + (Math.random() - 0.5) * 3)),
      }))

      setEnergyRealTime((prev) => ({
        ...prev,
        currentPower: Math.max(1.5, Math.min(3.5, prev.currentPower + (Math.random() - 0.5) * 0.3)),
        batteryLevel: Math.max(70, Math.min(100, prev.batteryLevel + (Math.random() - 0.5) * 2)),
        capacitorCharge: Math.max(85, Math.min(100, prev.capacitorCharge + (Math.random() - 0.5) * 1)),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Inactive":
        return "bg-yellow-100 text-yellow-800"
      case "Ready":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case "Active":
        return <Activity className="w-4 h-4" />
      case "Inactive":
        return <Timer className="w-4 h-4" />
      case "Ready":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2"> Sustainability Monitoring Dashboard</h2>
        <p className="text-gray-600">
          Real-time monitoring of Smart Compost Booster (SCBM) and Energy Recovery systems
        </p>
      </div>

      <Tabs defaultValue="scbm" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="scbm">SCBM Dashboard</TabsTrigger>
          <TabsTrigger value="energy">Energy Recovery</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* SCBM Dashboard */}
        <TabsContent value="scbm" className="space-y-6">
          {/* Live Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                <Thermometer className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{realTimeData.temperature.toFixed(1)}°C</div>
                <p className="text-xs opacity-80">Optimal: 40-50°C</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                <Droplets className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{realTimeData.humidity.toFixed(1)}%</div>
                <p className="text-xs opacity-80">Optimal: 60-70%</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Composting Phase</CardTitle>
                {getPhaseIcon(realTimeData.phase)}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{realTimeData.phase}</div>
                <p className="text-xs opacity-80">{realTimeData.phaseProgress}% complete</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Microbial Activity</CardTitle>
                <FlaskConical className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{realTimeData.microbialActivity.toFixed(0)}%</div>
                <p className="text-xs opacity-80">High activity level</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Live Environmental Data */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Thermometer className="w-5 h-5 mr-2 text-orange-600" />
                  Live Environmental Conditions
                </CardTitle>
                <CardDescription>Real-time temperature and humidity monitoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Temperature Gauge */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Temperature</span>
                    <span className="text-sm font-bold text-orange-600">{realTimeData.temperature.toFixed(1)}°C</span>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 via-green-500 to-red-500 h-3 rounded-full relative">
                    <div
                      className="absolute top-0 w-3 h-3 bg-white border-2 border-gray-800 rounded-full transform -translate-x-1/2"
                      style={{ left: `${Math.min(100, Math.max(0, (realTimeData.temperature - 20) * 2))}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>20°C</span>
                    <span>Optimal Zone</span>
                    <span>70°C</span>
                  </div>
                </div>

                {/* Humidity Gauge */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Humidity</span>
                    <span className="text-sm font-bold text-blue-600">{realTimeData.humidity.toFixed(1)}%</span>
                  </div>
                  <Progress value={realTimeData.humidity} className="h-3" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>Optimal: 60-70%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Historical Chart Placeholder */}
                <div className="bg-gray-100 rounded-lg p-4 h-32">
                  <div className="text-center text-gray-500 h-full flex items-center justify-center">
                    <div>
                      <BarChart3 className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">24-Hour Temperature & Humidity Chart</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Composting Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="w-5 h-5 mr-2 text-green-600" />
                  Composting Status & Control
                </CardTitle>
                <CardDescription>Phase monitoring and microbial activator management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Phase Status */}
                <div className="text-center">
                  <Badge className={`mb-4 ${getPhaseColor(realTimeData.phase)}`}>
                    {getPhaseIcon(realTimeData.phase)}
                    <span className="ml-2">{realTimeData.phase} Phase</span>
                  </Badge>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Phase Progress</span>
                      <span>{realTimeData.phaseProgress}%</span>
                    </div>
                    <Progress value={realTimeData.phaseProgress} className="h-2" />
                    <p className="text-xs text-gray-500">Estimated completion: {realTimeData.estimatedCompletion}</p>
                  </div>
                </div>

                {/* Activator Usage */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-medium text-purple-900 mb-3">Microbial Activator</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Today's Usage</span>
                      <span className="font-bold text-purple-600">{realTimeData.activatorUsage}ml</span>
                    </div>
                    <Progress value={(realTimeData.activatorUsage / 100) * 100} className="h-2" />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Last dose: {realTimeData.lastActivatorDose}</span>
                      <span>Capacity: 100ml</span>
                    </div>
                  </div>
                </div>

                {/* Maturity Level */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-3">Compost Maturity</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Maturity Level</span>
                      <span className="font-bold text-green-600">{realTimeData.maturityLevel}%</span>
                    </div>
                    <Progress value={realTimeData.maturityLevel} className="h-2" />
                    <p className="text-xs text-green-700">
                      {realTimeData.maturityLevel >= 80 ? "Ready for harvest" : "Still composting"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Control Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FlaskConical className="w-5 h-5 mr-2 text-blue-600" />
                SCBM Control Panel
              </CardTitle>
              <CardDescription>Manual controls and system settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="font-medium">Activator Control</h4>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <FlaskConical className="w-4 h-4 mr-2" />
                    Dispense Activator
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Schedule Auto-Dose
                  </Button>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium">Phase Control</h4>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Activity className="w-4 h-4 mr-2" />
                    Force Phase Transition
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Reset Phase Timer
                  </Button>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium">System Actions</h4>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Recycle className="w-4 h-4 mr-2" />
                    Harvest Compost
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    System Calibration
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Energy Recovery */}
        <TabsContent value="energy" className="space-y-6">
          {/* Energy Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Power</CardTitle>
                <Zap className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{energyRealTime.currentPower.toFixed(1)}W</div>
                <p className="text-xs opacity-80">From decomposition heat</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Daily Generation</CardTitle>
                <Sun className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{energyRealTime.dailyGeneration}Wh</div>
                <p className="text-xs opacity-80">Today's total</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Battery Level</CardTitle>
                <Battery className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{energyRealTime.batteryLevel}%</div>
                <p className="text-xs opacity-80">Backup power</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Efficiency</CardTitle>
                <TrendingUp className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{energyRealTime.systemEfficiency}%</div>
                <p className="text-xs opacity-80">Energy conversion</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Thermoelectric Generator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-600" />
                  Thermoelectric Generator
                </CardTitle>
                <CardDescription>Power generation from decomposition heat</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Power Output Gauge */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Power Output</span>
                    <span className="text-sm font-bold text-yellow-600">{energyRealTime.currentPower.toFixed(1)}W</span>
                  </div>
                  <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-4 rounded-full relative">
                    <div
                      className="absolute top-0 w-4 h-4 bg-white border-2 border-gray-800 rounded-full transform -translate-x-1/2"
                      style={{ left: `${(energyRealTime.currentPower / 5) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0W</span>
                    <span>Max: 5W</span>
                  </div>
                </div>

                {/* Daily Generation */}
                <div className="bg-yellow-50 rounded-lg p-4">
                  <h4 className="font-medium text-yellow-900 mb-2">Daily Energy Generation</h4>
                  <div className="text-2xl font-bold text-yellow-600 mb-1">{energyRealTime.dailyGeneration}Wh</div>
                  <p className="text-sm text-yellow-700">Target: 20Wh/day</p>
                  <Progress value={(energyRealTime.dailyGeneration / 20) * 100} className="mt-2 h-2" />
                </div>

                {/* Heat Source Info */}
                <div className="bg-orange-50 rounded-lg p-4">
                  <h4 className="font-medium text-orange-900 mb-2">Heat Source Analysis</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-orange-700">Hot Side:</span>
                      <div className="font-bold text-orange-600">{realTimeData.temperature.toFixed(1)}°C</div>
                    </div>
                    <div>
                      <span className="text-orange-700">Cold Side:</span>
                      <div className="font-bold text-orange-600">25.3°C</div>
                    </div>
                    <div>
                      <span className="text-orange-700">ΔT:</span>
                      <div className="font-bold text-orange-600">{(realTimeData.temperature - 25.3).toFixed(1)}°C</div>
                    </div>
                    <div>
                      <span className="text-orange-700">Efficiency:</span>
                      <div className="font-bold text-orange-600">{energyRealTime.systemEfficiency}%</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Power Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Power className="w-5 h-5 mr-2 text-blue-600" />
                  Power Distribution & Storage
                </CardTitle>
                <CardDescription>Energy allocation to system components</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Component Power Usage */}
                <div>
                  <h4 className="font-medium mb-3">Component Power Usage</h4>
                  <div className="space-y-3">
                    {Object.entries(energyRealTime.componentsStatus).map(([component, data]) => (
                      <div key={component} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${data.status === "active" ? "bg-green-500" : "bg-red-500"}`}
                          ></div>
                          <span className="text-sm font-medium capitalize">{component}</span>
                        </div>
                        <span className="text-sm font-bold text-blue-600">{data.power}W</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Battery Status */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-3">Battery & Capacitor Status</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm">Battery Level</span>
                        <span className="text-sm font-bold text-blue-600">{energyRealTime.batteryLevel}%</span>
                      </div>
                      <Progress value={energyRealTime.batteryLevel} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm">Capacitor Charge</span>
                        <span className="text-sm font-bold text-blue-600">{energyRealTime.capacitorCharge}%</span>
                      </div>
                      <Progress value={energyRealTime.capacitorCharge} className="h-2" />
                    </div>
                  </div>
                </div>

                {/* Energy Balance */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-2">Energy Balance</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-green-700">Generated:</span>
                      <div className="font-bold text-green-600">{energyRealTime.currentPower.toFixed(1)}W</div>
                    </div>
                    <div>
                      <span className="text-green-700">Consumed:</span>
                      <div className="font-bold text-green-600">
                        {Object.values(energyRealTime.componentsStatus)
                          .reduce((sum, comp) => sum + comp.power, 0)
                          .toFixed(1)}
                        W
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-green-200">
                    <span className="text-green-700">Net Balance:</span>
                    <div className="font-bold text-green-600">
                      +
                      {(
                        energyRealTime.currentPower -
                        Object.values(energyRealTime.componentsStatus).reduce((sum, comp) => sum + comp.power, 0)
                      ).toFixed(1)}
                      W
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Historical Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
                  Historical Performance
                </CardTitle>
                <CardDescription>7-day sustainability metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-6 h-64 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                    <p>Energy Generation vs Consumption Chart</p>
                    <p className="text-sm mt-1">Weekly sustainability trends</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Efficiency Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Efficiency Metrics
                </CardTitle>
                <CardDescription>System performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-green-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">94%</div>
                    <div className="text-sm text-green-700">Compost Quality</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">87%</div>
                    <div className="text-sm text-blue-700">Energy Efficiency</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-purple-600">12.5kg</div>
                    <div className="text-sm text-purple-700">Compost Produced</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-orange-600">156Wh</div>
                    <div className="text-sm text-orange-700">Weekly Energy</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Environmental Impact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Leaf className="w-5 h-5 mr-2 text-green-600" />
                Environmental Impact Summary
              </CardTitle>
              <CardDescription>Sustainability achievements and carbon footprint reduction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Recycle className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">85%</div>
                  <div className="text-sm text-gray-600">Waste Diverted</div>
                  <div className="text-xs text-gray-500 mt-1">from landfills</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">2.4kWh</div>
                  <div className="text-sm text-gray-600">Energy Generated</div>
                  <div className="text-xs text-gray-500 mt-1">this month</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Leaf className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600">45kg</div>
                  <div className="text-sm text-gray-600">CO₂ Reduced</div>
                  <div className="text-xs text-gray-500 mt-1">carbon footprint</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FlaskConical className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-600">98%</div>
                  <div className="text-sm text-gray-600">Compost Purity</div>
                  <div className="text-xs text-gray-500 mt-1">quality grade</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
