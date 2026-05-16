"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Activity,
  Bell,
  Search,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", revenue: 4000, attendance: 92 },
  { name: "Feb", revenue: 3000, attendance: 95 },
  { name: "Mar", revenue: 5000, attendance: 88 },
  { name: "Apr", revenue: 2780, attendance: 90 },
  { name: "May", revenue: 8900, attendance: 96 },
  { name: "Jun", revenue: 4390, attendance: 85 },
];

export default function Dashboard() {
  const [studentCount, setStudentCount] = useState(0);
  const [atRiskCount, setAtRiskCount] = useState(0);
  const [inquiryCount, setInquiryCount] = useState(0);
  const [students, setStudents] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentsRes = await axios.get("http://127.0.0.1:8000/api/v1/students");
        const inquiriesRes = await axios.get("http://127.0.0.1:8000/api/v1/inquiries");
        
        setStudents(studentsRes.data);
        setInquiries(inquiriesRes.data);

        setStudentCount(studentsRes.data.length);
        const atRisk = studentsRes.data.filter((s: any) => s.risk_score > 0.5).length;
        setAtRiskCount(atRisk);
        setInquiryCount(inquiriesRes.data.length);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-800 border-r dark:border-slate-700 hidden md:flex flex-col">
        <div className="p-6 border-b dark:border-slate-700 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
            AI
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
            IntelliFlow
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-2">
            <Activity className="w-4 h-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Users className="w-4 h-4" /> Students
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <GraduationCap className="w-4 h-4" /> Courses
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <AlertCircle className="w-4 h-4" /> Risks
          </Button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b dark:border-slate-700 flex items-center justify-between px-6">
          <div className="flex items-center gap-4 w-96">
            <Search className="w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Ask AI: 'Which students missed 3 classes?'"
              className="bg-slate-100 dark:bg-slate-700 border-none w-full focus-visible:ring-1 focus-visible:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5 text-slate-500" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border-2 border-white dark:border-slate-800 shadow-sm"></div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                Overview
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                Welcome back! Here's your institute's AI summary.
              </p>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              Generate AI Report
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Total Students
                  </CardTitle>
                  <Users className="w-4 h-4 text-indigo-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{studentCount > 0 ? studentCount : "1,248"}</div>
                  <p className="text-xs text-green-500 mt-1 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" /> +12% from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Active Inquiries
                  </CardTitle>
                  <Activity className="w-4 h-4 text-indigo-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{inquiryCount > 0 ? inquiryCount : "145"}</div>
                  <p className="text-xs text-slate-400 mt-1">Requiring follow-up</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    At-Risk Students
                  </CardTitle>
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-rose-600">{atRiskCount > 0 ? atRiskCount : "42"}</div>
                  <p className="text-xs text-rose-400 mt-1">
                    AI predicted high dropout risk
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Monthly Revenue
                  </CardTitle>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$42,800</div>
                  <p className="text-xs text-green-500 mt-1 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" /> +8% from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Revenue & Attendance Trends</CardTitle>
                <CardDescription>
                  Correlation between attendance rates and monthly revenue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis
                        yAxisId="left"
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="revenue"
                        stroke="#6366f1"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="attendance"
                        stroke="#10b981"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AI Workflow Alerts</CardTitle>
                <CardDescription>Automated actions taking place</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      text: "Sent WhatsApp reminders to 15 parents for pending fees.",
                      time: "10m ago",
                      color: "text-emerald-500",
                      bg: "bg-emerald-50",
                    },
                    {
                      text: "Flagged 'Sarah Connor' for potential dropout (Risk Score: 0.85).",
                      time: "1h ago",
                      color: "text-rose-500",
                      bg: "bg-rose-50",
                    },
                    {
                      text: "Processed 42 new inquiries from Facebook leads.",
                      time: "2h ago",
                      color: "text-indigo-500",
                      bg: "bg-indigo-50",
                    },
                  ].map((alert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex gap-3"
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-2 shrink-0 bg-current ${alert.color}`}
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {alert.text}
                        </p>
                        <span className="text-xs text-slate-400">
                          {alert.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-6">
                  View All Automations
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Data Tables Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Students</CardTitle>
                <CardDescription>Latest enrollments and risk status.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Risk Score</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.first_name} {student.last_name}</TableCell>
                        <TableCell>{student.email}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${student.risk_score > 0.5 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                            {(student.risk_score * 100).toFixed(0)}% Risk
                          </span>
                        </TableCell>
                        <TableCell>{student.is_active ? "Active" : "Inactive"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Inquiries</CardTitle>
                <CardDescription>Leads needing follow-up.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Conversion AI</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inquiries.map((inq) => (
                      <TableRow key={inq.id}>
                        <TableCell className="font-medium">{inq.student_name}</TableCell>
                        <TableCell>{inq.course_interest}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${inq.conversion_score > 0.7 ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
                            {(inq.conversion_score * 100).toFixed(0)}% Prob
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-slate-500">{inq.status}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
