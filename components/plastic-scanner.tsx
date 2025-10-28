"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  Scan,
  AlertTriangle,
  CheckCircle,
  Info,
  Trash2,
  RotateCcw,
  Zap,
  Database,
  Users,
  Award,
  Clock,
  Wifi,
  Battery,
  Signal,
} from "lucide-react"

// Plastic type definitions with NIR spectroscopy data
const plasticTypes = {
  PET: {
    code: 1,
    name: "PET (Polyethylene Terephthalate)",
    recyclable: true,
    recyclabilityScore: 95,
    description: "High-quality recyclable plastic, commonly used for beverage bottles",
    disposal: "Recycle in standard recycling bins - High value material",
    color: "green",
    examples: ["Water bottles", "Soda bottles", "Food containers"],
    nirSignature: "1715, 1680, 1410 cm⁻¹",
    purity: 98.5,
  },
  HDPE: {
    code: 2,
    name: "HDPE (High-Density Polyethylene)",
    recyclable: true,
    recyclabilityScore: 90,
    description: "Excellent recyclability, used for milk jugs and detergent bottles",
    disposal: "Recycle in standard recycling bins - High demand material",
    color: "green",
    examples: ["Milk jugs", "Detergent bottles", "Shopping bags"],
    nirSignature: "2915, 2848, 1463 cm⁻¹",
    purity: 97.2,
  },
  PVC: {
    code: 3,
    name: "PVC (Polyvinyl Chloride)",
    recyclable: false,
    recyclabilityScore: 15,
    description: "Contains chlorine - not suitable for standard recycling",
    disposal: "Do not recycle - Take to specialized PVC collection centers",
    color: "red",
    examples: ["Pipes", "Vinyl siding", "Some packaging"],
    nirSignature: "2970, 1435, 1255 cm⁻¹",
    purity: 94.8,
  },
  LDPE: {
    code: 4,
    name: "LDPE (Low-Density Polyethylene)",
    recyclable: true,
    recyclabilityScore: 75,
    description: "Flexible plastic requiring special collection programs",
    disposal: "Take to grocery store collection bins or special drop-off points",
    color: "yellow",
    examples: ["Plastic bags", "Squeeze bottles", "Flexible lids"],
    nirSignature: "2915, 2848, 1463 cm⁻¹",
    purity: 96.1,
  },
  PP: {
    code: 5,
    name: "PP (Polypropylene)",
    recyclable: true,
    recyclabilityScore: 80,
    description: "Growing recyclability with increasing market demand",
    disposal: "Recycle in standard recycling bins where accepted",
    color: "green",
    examples: ["Yogurt containers", "Bottle caps", "Straws"],
    nirSignature: "2950, 2868, 1456 cm⁻¹",
    purity: 95.7,
  },
  PS: {
    code: 6,
    name: "PS (Polystyrene)",
    recyclable: false,
    recyclabilityScore: 10,
    description: "Difficult to recycle due to contamination and low density",
    disposal: "Do not recycle - Dispose with regular waste",
    color: "red",
    examples: ["Disposable cups", "Takeout containers", "Foam packaging"],
    nirSignature: "3025, 1601, 1493 cm⁻¹",
    purity: 92.3,
  },
  OTHER: {
    code: 7,
    name: "Other Plastics/Mixed",
    recyclable: false,
    recyclabilityScore: 25,
    description: "Complex mixed plastics or specialty materials",
    disposal: "Check with local recycling facility for specific guidance",
    color: "yellow",
    examples: ["Mixed plastics", "Specialty containers", "Multi-layer packaging"],
    nirSignature: "Variable spectrum",
    purity: 89.4,
  },
}

// Mock RePlasTex device simulation
const simulateRePlasTexScan = async (): Promise<{
  type: keyof typeof plasticTypes
  confidence: number
  scanTime: number
  deviceStatus: string
}> => {
  // Simulate NIR spectroscopy processing time
  await new Promise((resolve) => setTimeout(resolve, 3000))

  const types = Object.keys(plasticTypes) as (keyof typeof plasticTypes)[]
  const randomType = types[Math.floor(Math.random() * types.length)]

  return {
    type: randomType,
    confidence: Math.floor(Math.random() * 20) + 80, // 80-100% confidence
    scanTime: Math.floor(Math.random() * 2000) + 1000, // 1-3 seconds
    deviceStatus: "Connected",
  }
}

export function PlasticScanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<keyof typeof plasticTypes | null>(null)
  const [scanConfidence, setScanConfidence] = useState<number>(0)
  const [deviceConnected, setDeviceConnected] = useState(true)
  const [batteryLevel, setBatteryLevel] = useState(85)
  const [scanHistory, setScanHistory] = useState<
    Array<{
      id: string
      type: keyof typeof plasticTypes
      timestamp: Date
      confidence: number
      userId?: string
    }>
  >([])

  const startRePlasTexScan = async () => {
    if (!deviceConnected) {
      alert("RePlasTex device not connected. Please check connection.")
      return
    }

    setIsScanning(true)
    setScanResult(null)

    try {
      const result = await simulateRePlasTexScan()
      setScanResult(result.type)
      setScanConfidence(result.confidence)

      // Add to scan history
      const newScan = {
        id: Date.now().toString(),
        type: result.type,
        timestamp: new Date(),
        confidence: result.confidence,
        userId: "user123", // Would come from auth context
      }
      setScanHistory((prev) => [newScan, ...prev.slice(0, 9)]) // Keep last 10 scans

      // Simulate battery drain
      setBatteryLevel((prev) => Math.max(prev - 1, 0))
    } catch (error) {
      console.error("Error during RePlasTex scan:", error)
      alert("Scan failed. Please try again.")
    } finally {
      setIsScanning(false)
    }
  }

  const resetScanner = () => {
    setScanResult(null)
    setScanConfidence(0)
    setIsScanning(false)
  }

  const plasticInfo = scanResult ? plasticTypes[scanResult] : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">RePlasTex Handheld Device 🔬</h2>
        <p className="text-gray-600">
          Lightweight handheld device with NIR Spectroscopy & TinyML for real-time plastic identification
        </p>
        <Badge className="mt-2 bg-purple-100 text-purple-800">Used by Citizens & Sanitation Workers</Badge>
      </div>

      {/* Usage Workflow */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-4 text-center">How RePlasTex Works</h3>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-purple-600 font-bold">1</span>
              </div>
              <h4 className="font-medium text-purple-900">Point Device</h4>
              <p className="text-sm text-purple-700">Aim RePlasTex at plastic item</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-purple-600 font-bold">2</span>
              </div>
              <h4 className="font-medium text-purple-900">NIR Scan</h4>
              <p className="text-sm text-purple-700">Spectroscopic analysis in 1-3s</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-purple-600 font-bold">3</span>
              </div>
              <h4 className="font-medium text-purple-900">Get Results</h4>
              <p className="text-sm text-purple-700">Instant recyclability status</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-purple-600 font-bold">4</span>
              </div>
              <h4 className="font-medium text-purple-900">Dispose Correctly</h4>
              <p className="text-sm text-purple-700">Follow disposal guidance</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Device Control Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-purple-600" />
                RePlasTex Device Control
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${deviceConnected ? "bg-green-500" : "bg-red-500"}`}></div>
                <span className="text-sm text-gray-600">{deviceConnected ? "Connected" : "Disconnected"}</span>
              </div>
            </CardTitle>
            <CardDescription>
              Handheld RePlasTex device for citizens and sanitation workers - Point at plastic item before disposal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Device Status */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <Battery className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <div className="text-sm font-medium">{batteryLevel}%</div>
                <div className="text-xs text-gray-500">Battery</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <Signal className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <div className="text-sm font-medium">Strong</div>
                <div className="text-xs text-gray-500">Signal</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <Wifi className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                <div className="text-sm font-medium">Online</div>
                <div className="text-xs text-gray-500">Status</div>
              </div>
            </div>

            {/* Scanning Interface */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg p-8 mb-4">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-600 border-t-transparent mx-auto"></div>
                    <div>
                      <p className="text-lg font-medium text-purple-900">NIR Spectroscopy Active</p>
                      <p className="text-sm text-purple-700">Analyzing molecular structure...</p>
                      <div className="mt-2">
                        <Progress value={66} className="w-full" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Scan className="w-16 h-16 mx-auto text-purple-600" />
                    <div>
                      <p className="text-lg font-medium text-purple-900">Device Ready</p>
                      <p className="text-sm text-purple-700">Hold device 2-5cm from plastic surface</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Control Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={startRePlasTexScan}
                  disabled={isScanning || !deviceConnected}
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                >
                  {isScanning ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Scanning...
                    </>
                  ) : (
                    <>
                      <Scan className="w-4 h-4 mr-2" />
                      Start NIR Scan
                    </>
                  )}
                </Button>
                {scanResult && (
                  <Button onClick={resetScanner} variant="outline">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Device Info */}
            <div className="text-xs text-gray-500 text-center space-y-1">
              <p>RePlasTex Handheld v2.1 | Weight: 180g | Battery: 8hrs</p>
              <p>NIR Range: 1000-2500 nm | TinyML: PlasticNet v3.2</p>
              <p>IP65 Rated | Ergonomic Design for Field Use</p>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Info className="w-5 h-5 mr-2 text-blue-600" />
              Spectroscopy Results
            </CardTitle>
            <CardDescription>Real-time plastic identification and recyclability analysis</CardDescription>
          </CardHeader>
          <CardContent>
            {scanResult && plasticInfo ? (
              <div className="space-y-6">
                {/* Confidence Score */}
                <div className="text-center">
                  <div className="text-4xl mb-2">{plasticInfo.recyclable ? "♻️" : "🚫"}</div>
                  <h3 className="text-xl font-bold text-gray-900">{plasticInfo.name}</h3>
                  <div className="flex items-center justify-center space-x-4 mt-2">
                    <Badge
                      variant="secondary"
                      className={`${
                        plasticInfo.color === "green"
                          ? "bg-green-100 text-green-800"
                          : plasticInfo.color === "red"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      Code #{plasticInfo.code}
                    </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-800">
                      {scanConfidence}% Confidence
                    </Badge>
                  </div>
                </div>

                {/* NIR Spectroscopy Data */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">NIR Signature</h4>
                  <p className="text-sm text-gray-600 font-mono">{plasticInfo.nirSignature}</p>
                  <div className="mt-2 flex justify-between text-xs text-gray-500">
                    <span>Purity: {plasticInfo.purity}%</span>
                    <span>Scan Time: 2.3s</span>
                  </div>
                </div>

                {/* Recyclability Score */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Recyclability Score</span>
                    <span className="text-sm font-bold">{plasticInfo.recyclabilityScore}%</span>
                  </div>
                  <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-3 rounded-full relative">
                    <div
                      className="absolute top-0 w-3 h-3 bg-white border-2 border-gray-800 rounded-full transform -translate-x-1/2"
                      style={{ left: `${plasticInfo.recyclabilityScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Disposal Instructions */}
                <Alert>
                  <div className="flex">
                    {plasticInfo.recyclable ? (
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600 mr-2 mt-0.5" />
                    )}
                    <div>
                      <AlertDescription className="font-medium">{plasticInfo.disposal}</AlertDescription>
                    </div>
                  </div>
                </Alert>

                {/* Description & Examples */}
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Material Properties</h4>
                    <p className="text-sm text-gray-600">{plasticInfo.description}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Common Applications</h4>
                    <div className="flex flex-wrap gap-2">
                      {plasticInfo.examples.map((example, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Data Logging Info */}
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="flex items-center text-blue-800 mb-1">
                    <Database className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">Data Logged Successfully</span>
                  </div>
                  <p className="text-xs text-blue-600">
                    Scan data sent to Smart Bin dashboard • Linked to user profile • GreenReward points pending
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Scan className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Point RePlasTex device at plastic item and scan</p>
                <p className="text-sm mt-2">NIR spectroscopy will identify plastic type instantly</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Scan History */}
      {scanHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-green-600" />
              Recent RePlasTex Scans
            </CardTitle>
            <CardDescription>Device scan history with confidence scores and timestamps</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {scanHistory.map((scan) => {
                const info = plasticTypes[scan.type]
                return (
                  <div key={scan.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{info.name.split(" ")[0]}</span>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="secondary"
                          className={`text-xs ${
                            info.color === "green"
                              ? "bg-green-100 text-green-800"
                              : info.color === "red"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          #{info.code}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {scan.confidence}%
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {scan.timestamp.toLocaleDateString()} at {scan.timestamp.toLocaleTimeString()}
                    </p>
                    <div className="flex items-center text-xs">
                      {info.recyclable ? (
                        <CheckCircle className="w-3 h-3 text-green-600 mr-1" />
                      ) : (
                        <Trash2 className="w-3 h-3 text-red-600 mr-1" />
                      )}
                      <span className={info.recyclable ? "text-green-600" : "text-red-600"}>
                        {info.recyclable ? "Recyclable" : "Not Recyclable"}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Integration Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Database className="w-5 h-5 mr-2 text-blue-600" />
              Smart Bin Integration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              RePlasTex scans are instantly logged before disposal, ensuring proper waste stream classification and
              municipal tracking.
            </p>
            <div className="text-xs text-gray-500">
              <p>• Pre-disposal identification</p>
              <p>• Waste stream purity improvement</p>
              <p>• Real-time municipal analytics</p>
              <p>• Recycling plant efficiency boost</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Users className="w-5 h-5 mr-2 text-green-600" />
              User Profile Linking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Citizens and workers can link their RePlasTex usage to profiles, creating accountability and enabling
              rewards for proper identification.
            </p>
            <div className="text-xs text-gray-500">
              <p>• Individual scan accountability</p>
              <p>• Worker performance tracking</p>
              <p>• Citizen engagement metrics</p>
              <p>• Audit trail for compliance</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Award className="w-5 h-5 mr-2 text-purple-600" />
              GreenReward System
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Earn reward points for proper plastic identification and disposal using the RePlasTex device.
            </p>
            <div className="text-xs text-gray-500">
              <p>• Points for accurate scans</p>
              <p>• Bonus for recyclable items</p>
              <p>• Leaderboard contributions</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Technical Specifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2 text-purple-600" />
            RePlasTex Technical Specifications
          </CardTitle>
          <CardDescription>Advanced NIR spectroscopy and TinyML capabilities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">NIR Spectroscopy</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Wavelength: 1000-2500 nm</p>
                <p>• Resolution: 8 cm⁻¹</p>
                <p>• Scan time: 1-3 seconds</p>
                <p>• Accuracy: 98.7%</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">TinyML Engine</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Model: PlasticNet v3.2</p>
                <p>• Edge processing</p>
                <p>• Real-time inference</p>
                <p>• 7 plastic types</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Connectivity</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Wi-Fi 802.11 b/g/n</p>
                <p>• Bluetooth 5.0</p>
                <p>• Cloud sync</p>
                <p>• Offline capable</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Physical</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>• Weight: 180g</p>
                <p>• Battery: 8 hours</p>
                <p>• IP65 rated</p>
                <p>• Ergonomic design</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
