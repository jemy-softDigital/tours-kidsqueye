import { useState } from "react";
import { Calendar, Users, Clock, Settings, Bell, Search, Plus, Filter, MapPin, Star, Eye, Edit, X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Index() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarStats = [
    { label: "Pending Requests", value: "3", color: "bg-yellow-500" },
    { label: "Confirmed Tours", value: "5", color: "bg-green-500" },
    { label: "Total Bookings", value: "19", color: "bg-blue-500" },
    { label: "This Week", value: "17h", color: "bg-purple-500" },
    { label: "Customer Rating", value: "4.6", color: "bg-pink-500" },
  ];

  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const availability = {
    Monday: "9:00 AM - 5:00 PM",
    Tuesday: "Double bookings",
    Wednesday: "9:00 AM - 5:00 PM", 
    Thursday: "Double bookings",
    Friday: "9:00 AM - 5:00 PM"
  };

  const tourRequests = [
    {
      id: 1,
      name: "Maria Garcia",
      email: "maria@example.com",
      date: "Sunday, December 15, 2024",
      time: "9:00 AM",
      child: "Youth Jazzz Dance",
      status: "confirmed",
      details: "Looking for teen jazz dancing for her daughter"
    },
    {
      id: 2,
      name: "James Wilson", 
      email: "james@example.com",
      date: "Wednesday, December 18, 2024",
      time: "2:30 PM",
      child: "Leon Wilson",
      status: "confirmed",
      details: "Interested in after school program"
    },
    {
      id: 3,
      name: "Kevin Davis",
      email: "kevin@example.com", 
      date: "Friday, January 10, 2025",
      time: "1:00 PM",
      child: "Marco Perez",
      status: "canceled",
      details: "Interested in our after school program"
    },
    {
      id: 4,
      name: "Sarah Johnson",
      email: "sarah@example.com",
      date: "Monday, January 13, 2025", 
      time: "9:00 AM",
      child: "Emily Johnson",
      status: "pending",
      details: "Booking a session for toddler and pre-school programs"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-100 text-green-800 border-green-200";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "canceled": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
      <div className="flex">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`w-80 min-h-screen bg-white border-r border-purple-200 shadow-lg transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed lg:relative z-50 lg:z-auto`}>
          <div className="p-6 border-b border-purple-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-purple-900">KidsQueue</h1>
                <p className="text-sm text-purple-600">Test Admin</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="p-6 space-y-4">
            <h2 className="text-sm font-medium text-purple-700 uppercase tracking-wide">MY CONTENT</h2>
            {sidebarStats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-purple-50 hover:shadow-sm transition-all duration-200 cursor-pointer transform hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                  <span className="text-sm text-purple-700">{stat.label}</span>
                </div>
                <span className="font-semibold text-purple-900">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* View Center Page */}
          <div className="p-6 border-t border-purple-200">
            <Button variant="outline" className="w-full border-purple-200 text-purple-700 hover:bg-purple-50">
              <Eye className="w-4 h-4 mr-2" />
              View Center Page
            </Button>
          </div>

          {/* Design Tools */}
          <div className="p-6 space-y-4">
            <h2 className="text-sm font-medium text-purple-700 uppercase tracking-wide">DESIGN TOOLS</h2>
            <Button variant="ghost" className="w-full justify-start text-purple-700 hover:bg-purple-50">
              Ad Formats Gallery
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:p-8 p-4">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-6 p-4 bg-white rounded-lg shadow-sm">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              className="text-purple-700"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-purple-900">KidsQueue</h1>
            <div className="w-8"></div> {/* Spacer for centering */}
          </div>

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-purple-900">Bright Start Academy at Falls Point</h1>
              <p className="text-purple-600 mt-1 text-sm lg:text-base">2 Uplund Weekly • High Satisfaction Score</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:gap-4">
              <Button variant="outline" className="border-purple-200 text-purple-700">
                <Bell className="w-4 h-4 mr-2" />
                Messages
              </Button>
              <Button variant="outline" className="border-purple-200 text-purple-700">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Upgrade
              </Button>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center transform hover:scale-110 transition-transform duration-200">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-yellow-900">Pending Requests</h3>
                    <p className="text-2xl font-bold text-yellow-900 animate-pulse">3</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center transform hover:scale-110 transition-transform duration-200">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-900">Confirmed Tours</h3>
                    <p className="text-2xl font-bold text-green-900">5</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center transform hover:scale-110 transition-transform duration-200">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-900">Up Requests</h3>
                    <p className="text-2xl font-bold text-blue-900">0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
            {/* Tour Availability */}
            <Card className="bg-white shadow-lg border-purple-200">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Tour Availability
                  </CardTitle>
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => setShowAddModal(true)}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/20"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Availability
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="font-medium text-purple-900">Current Availability</h3>
                  {weekDays.map((day) => (
                    <div key={day} className="flex items-center justify-between p-4 rounded-lg bg-purple-50 border border-purple-100 hover:bg-purple-100 hover:border-purple-200 transition-all duration-200 cursor-pointer hover:shadow-sm">
                      <div>
                        <p className="font-medium text-purple-900">{day}</p>
                        <p className="text-sm text-purple-600">{availability[day as keyof typeof availability]}</p>
                      </div>
                      {availability[day as keyof typeof availability] === "Double bookings" && (
                        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                          Double bookings
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tour Requests */}
            <Card className="bg-white shadow-lg border-purple-200">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Tour Requests
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                      <Filter className="w-4 h-4 mr-1" />
                      List
                    </Button>
                    <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                      <Calendar className="w-4 h-4 mr-1" />
                      Calendar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400" />
                      <Input 
                        placeholder="Filter by status" 
                        className="pl-10 border-purple-200 focus:border-purple-400 focus:ring-purple-400"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="border-purple-200 text-purple-700 hover:bg-purple-50">
                      All statuses
                    </Button>
                  </div>
                  
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {tourRequests.map((request, index) => (
                      <div
                        key={request.id}
                        className="p-4 rounded-lg border border-purple-100 bg-purple-50/50 hover:bg-purple-100 hover:border-purple-200 hover:shadow-sm transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                        style={{
                          animation: `fadeInUp 0.5s ease-out ${index * 100}ms both`
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarFallback className="bg-purple-200 text-purple-700">
                                {request.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-purple-900">{request.name}</p>
                              <p className="text-sm text-purple-600">{request.email}</p>
                              <p className="text-sm text-purple-600 mt-1">{request.date}</p>
                              <p className="text-sm text-purple-600">{request.time}</p>
                              <p className="text-sm text-purple-700 font-medium mt-1">Child: {request.child}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(request.status)}>
                              {request.status}
                            </Badge>
                            <Button variant="ghost" size="sm" className="text-purple-600 hover:bg-purple-100">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-purple-600 mt-2 ml-13">{request.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Availability Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-purple-900">Add Tour Availability</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-purple-700 mb-2">Day of Week</label>
                <select className="w-full p-2 border border-purple-200 rounded-lg focus:border-purple-400 focus:ring-purple-400">
                  <option>Select day</option>
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-purple-700 mb-2">Start Time</label>
                <Input type="time" className="border-purple-200 focus:border-purple-400 focus:ring-purple-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-purple-700 mb-2">End Time (Optional)</label>
                <Input type="time" className="border-purple-200 focus:border-purple-400 focus:ring-purple-400" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="doubleBooking" className="rounded border-purple-300 text-purple-600 focus:ring-purple-500" />
                <label htmlFor="doubleBooking" className="text-sm text-purple-700">Allow double bookings</label>
              </div>
              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                  Add Availability
                </Button>
                <Button variant="outline" onClick={() => setShowAddModal(false)} className="border-purple-200 text-purple-700">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
