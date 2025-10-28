import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Smartphone, BarChart3, Users, Recycle, Award, Shield, Globe, Leaf } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SmartBin</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-gray-600 hover:text-green-600 transition-colors">
              Features
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-gray-600 hover:text-green-600 transition-colors">
              Contact
            </Link>
          </div>
          <div className="flex items-center space-x-3">
            <Link href="/citizen">
              <Button variant="outline" size="sm">
                Citizen Portal
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Admin Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">🌱 Smart Waste Management System</Badge>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Revolutionizing
          <span className="text-green-600 block">Waste Management</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          AI-powered smart bins with IoT sensors, real-time monitoring, and citizen engagement through our GreenReward
          system. Making cities cleaner, one bin at a time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/admin">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 px-8">
              <BarChart3 className="w-5 h-5 mr-2" />
              View Dashboard
            </Button>
          </Link>
          <Link href="/citizen">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              <Award className="w-5 h-5 mr-2" />
              Earn Rewards
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Features</h2>
          <p className="text-xl text-gray-600">Everything you need for smart waste management</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Admin Features */}
          <Card className="border-2 border-blue-100 hover:border-blue-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-blue-900">Admin Dashboard</CardTitle>
              <CardDescription>Complete monitoring and management system</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Real-time bin status monitoring</li>
                <li>• GPS location tracking</li>
                <li>• Alert notifications panel</li>
                <li>• Waste analytics & reports</li>
                <li>• Predictive alerts</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-100 hover:border-green-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-green-900">Citizen Portal</CardTitle>
              <CardDescription>Engaging citizens in waste management</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• GreenReward system</li>
                <li>• Personal disposal history</li>
                <li>• Local leaderboards</li>
                <li>• Reward redemption</li>
                <li>• Educational content</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-purple-900">IoT Integration</CardTitle>
              <CardDescription>Smart sensors and AI-powered monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Ultrasonic fill sensors</li>
                <li>• Weight measurement</li>
                <li>• QR/NFC scanning</li>
                <li>• Auto SMS alerts</li>
                <li>• AI waste classification</li>
                <li>• Plastic type identification</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-100 hover:border-green-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-green-900">Sustainability Monitoring</CardTitle>
              <CardDescription>SCBM & Energy Recovery systems for eco-friendly operations</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Live temperature & humidity monitoring</li>
                <li>• Composting phase status tracking</li>
                <li>• Microbial activator usage logs</li>
                <li>• Thermoelectric power generation</li>
                <li>• Component energy distribution</li>
                <li>• Battery/capacitor charge status</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-100 hover:border-orange-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle className="text-orange-900">Location Tracking</CardTitle>
              <CardDescription>GPS-enabled bin monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Real-time GPS tracking</li>
                <li>• Interactive map view</li>
                <li>• Route optimization</li>
                <li>• Collection history</li>
                <li>• Area-wise analytics</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-100 hover:border-red-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle className="text-red-900">Security & Privacy</CardTitle>
              <CardDescription>Data protection and user privacy</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Role-based access control</li>
                <li>• Data encryption</li>
                <li>• Privacy compliance</li>
                <li>• Secure authentication</li>
                <li>• Audit trails</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-teal-600" />
              </div>
              <CardTitle className="text-teal-900">Accessibility</CardTitle>
              <CardDescription>Inclusive design for everyone</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Responsive design</li>
                <li>• Multilingual support</li>
                <li>• WCAG compliance</li>
                <li>• Mobile optimization</li>
                <li>• Voice assistance ready</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-green-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-100">Smart Bins Deployed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-green-100">Citizens Engaged</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">85%</div>
              <div className="text-green-100">Waste Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-green-100">Real-time Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Transform Your City?</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Join the smart waste management revolution and create cleaner, more sustainable communities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/admin">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 px-8">
              Start Monitoring
            </Button>
          </Link>
          <Link href="/citizen">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              Join as Citizen
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">SmartBin</span>
              </div>
              <p className="text-gray-400">Making cities cleaner with AI-powered smart waste management.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Real-time Monitoring</li>
                <li>Citizen Engagement</li>
                <li>Analytics Dashboard</li>
                <li>Reward System</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Help Center</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SmartBin. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
