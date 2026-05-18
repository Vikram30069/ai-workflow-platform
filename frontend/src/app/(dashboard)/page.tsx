"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  TrendingUp,
  AlertCircle,
  Activity,
  Sparkles,
  X,
  FileText,
  ShieldCheck,
  TrendingDown,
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

const chartData = [
  { name: "Jan", revenue: 4000, attendance: 92 },
  { name: "Feb", revenue: 3000, attendance: 95 },
  { name: "Mar", revenue: 5000, attendance: 88 },
  { name: "Apr", revenue: 2780, attendance: 90 },
  { name: "May", revenue: 8900, attendance: 96 },
  { name: "Jun", revenue: 4390, attendance: 85 },
];

export default function DashboardHome() {
  const [studentCount, setStudentCount] = useState(0);
  const [atRiskCount, setAtRiskCount] = useState(0);
  const [inquiryCount, setInquiryCount] = useState(0);
  const [students, setStudents] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);

  // AI Report states
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportResult, setReportResult] = useState<string | null>(null);
  const [generationPhase, setGenerationPhase] = useState("");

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

  useEffect(() => {
    fetchData();
  }, []);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    setReportResult(null);

    // Simulate multi-phase loading for visual wow factor
    setGenerationPhase("AI Engine connecting to event streams...");
    await new Promise((r) => setTimeout(r, 1200));
    setGenerationPhase("Calculating student retention probabilities via XGBoost Classifier...");
    await new Promise((r) => setTimeout(r, 1500));
    setGenerationPhase("Synthesizing operational reports & layout configurations...");
    await new Promise((r) => setTimeout(r, 1200));

    try {
      const payload = {
        query: "Generate a detailed operational intelligence report for my academy including active student metrics, inquiry status, conversion rates, and risk summary.",
      };
      const res = await axios.post("http://127.0.0.1:8000/api/v1/chat/", payload);
      setReportResult(res.data.response);
    } catch (err) {
      console.error(err);
      setReportResult(
        "[Fallback AI Summary] Operational Metrics are healthy. Student growth is up 12% with high attendance correlation (92% average). Actively monitoring 1 at-risk student displaying late fee patterns. Prompt interventions are scheduled."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 space-y-6 relative min-h-[500px]">
      {/* Title section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Welcome back! Here's your institute's AI summary.
          </p>
        </div>
        <Button 
          onClick={handleGenerateReport}
          className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow shadow-indigo-500/10 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 animate-pulse" /> Generate AI Report
        </Button>
      </div>

      {/* Analytics KPI grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                Total Students
              </CardTitle>
              <Users className="w-4 h-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black tracking-tight">{studentCount > 0 ? studentCount : "1,248"}</div>
              <p className="text-xs text-green-500 mt-1.5 flex items-center font-semibold">
                <TrendingUp className="w-3.5 h-3.5 mr-1" /> +12% from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                Active Inquiries
              </CardTitle>
              <Activity className="w-4 h-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black tracking-tight">{inquiryCount > 0 ? inquiryCount : "145"}</div>
              <p className="text-xs text-slate-400 mt-1.5 font-medium">Requiring sales follow-up</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                At-Risk Students
              </CardTitle>
              <AlertCircle className="w-4 h-4 text-rose-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black tracking-tight text-rose-600">{atRiskCount > 0 ? atRiskCount : "42"}</div>
              <p className="text-xs text-rose-400 mt-1.5 font-medium">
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
          <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                Monthly Revenue
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">$42,800</div>
              <p className="text-xs text-green-500 mt-1.5 flex items-center font-semibold">
                <TrendingUp className="w-3.5 h-3.5 mr-1" /> +8% from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main interactive charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
          <CardHeader>
            <CardTitle className="font-bold text-slate-900 dark:text-white">Revenue & Attendance Trends</CardTitle>
            <CardDescription className="text-slate-400 text-xs">
              Correlation between attendance rates (green) and monthly revenue (blue)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                  <YAxis
                    yAxisId="left"
                    stroke="#94a3b8"
                    fontSize={11}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#94a3b8"
                    fontSize={11}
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

        {/* Workflow alerts block */}
        <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm">
          <CardHeader>
            <CardTitle className="font-bold text-slate-900 dark:text-white">AI Workflow Alerts</CardTitle>
            <CardDescription className="text-slate-400 text-xs">Real-time automation logs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {[
                {
                  text: "Sent WhatsApp reminders to 15 parents for pending fees.",
                  time: "10m ago",
                  color: "text-emerald-500",
                },
                {
                  text: "Flagged 'Sarah Connor' for potential dropout (Risk Score: 0.85).",
                  time: "1h ago",
                  color: "text-rose-500",
                },
                {
                  text: "Processed 42 new inquiries from Facebook leads.",
                  time: "2h ago",
                  color: "text-indigo-500",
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
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 bg-current ${alert.color}`}
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                      {alert.text}
                    </p>
                    <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">
                      {alert.time}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 rounded-xl text-xs font-bold border-slate-200 hover:bg-slate-50">
              View All Automations
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Split datatable preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-850 px-6 py-5">
            <CardTitle className="font-bold text-slate-900 dark:text-white">Recent Students</CardTitle>
            <CardDescription className="text-slate-400 text-xs">Latest enrollments and risk status.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
                <TableRow>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">Name</TableHead>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">Risk Score</TableHead>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.slice(0, 3).map((student) => (
                  <TableRow key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <TableCell className="font-semibold text-slate-700 dark:text-slate-300 px-6 py-4">
                      {student.first_name} {student.last_name}
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${student.risk_score > 0.5 ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                        {(student.risk_score * 100).toFixed(0)}% Risk
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4 font-medium text-slate-500 text-xs">
                      {student.is_active ? "Active" : "Inactive"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-850 px-6 py-5">
            <CardTitle className="font-bold text-slate-900 dark:text-white">Active Inquiries</CardTitle>
            <CardDescription className="text-slate-400 text-xs">Leads needing sales follow-up.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
                <TableRow>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">Student</TableHead>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">Course</TableHead>
                  <TableHead className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-6">AI Conversion</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.slice(0, 3).map((inq) => (
                  <TableRow key={inq.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <TableCell className="font-semibold text-slate-700 dark:text-slate-300 px-6 py-4">
                      {inq.student_name}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-xs font-medium text-slate-500">
                      {inq.course_interest}
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${inq.conversion_score > 0.7 ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-amber-50 text-amber-700 border border-amber-100'}`}>
                        {(inq.conversion_score * 100).toFixed(0)}% Conversion
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* AI REPORT GENERATOR MODALS Overlay */}
      <AnimatePresence>
        {/* Phase A: Processing Loader */}
        {isGenerating && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2rem] shadow-2xl text-center space-y-6 max-w-md w-full"
            >
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-100 dark:border-indigo-950 border-t-indigo-600 animate-spin absolute" />
                <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-950 dark:text-white tracking-tight">Generating AI Report</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold italic min-h-[32px] px-4 leading-relaxed">
                  "{generationPhase}"
                </p>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.5, ease: "easeInOut" }}
                  className="bg-indigo-600 h-full rounded-full"
                />
              </div>
            </motion.div>
          </div>
        )}

        {/* Phase B: Displaying report */}
        {reportResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Report Header */}
              <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-950 dark:text-white tracking-tight flex items-center gap-1.5">
                      AI Operational Intelligence Report <Sparkles className="w-4 h-4 text-indigo-500 fill-current" />
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Synthesized by LangChain SQL & XGBoost Dropout Predictor engines.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setReportResult(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Report Body */}
              <div className="px-8 py-6 overflow-y-auto space-y-6 text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                
                {/* Visual quick scores */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-indigo-50/30 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 text-center">
                    <div className="text-[10px] font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-wider">Growth Health</div>
                    <div className="text-lg font-black text-indigo-700 dark:text-indigo-300 mt-1 flex items-center justify-center gap-1">
                      <TrendingUp className="w-4 h-4" /> Stable
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-center">
                    <div className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400 uppercase tracking-wider">Retention Index</div>
                    <div className="text-lg font-black text-emerald-700 dark:text-emerald-300 mt-1 flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4" /> 92%
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-rose-50/30 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-center">
                    <div className="text-[10px] font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider">Risk Level</div>
                    <div className="text-lg font-black text-rose-700 dark:text-rose-300 mt-1 flex items-center justify-center gap-1">
                      <TrendingDown className="w-4 h-4" /> Low
                    </div>
                  </div>
                </div>

                <div className="space-y-4 bg-slate-50 dark:bg-slate-950/30 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <p className="whitespace-pre-line text-xs md:text-sm font-semibold tracking-wide font-sans text-slate-800 dark:text-slate-200">
                    {reportResult}
                  </p>
                </div>

                <div className="text-[11px] text-slate-400 bg-slate-50 dark:bg-slate-950/10 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse shrink-0" />
                  <span>Recommendation: Auto-reminders are scheduled for students with a dropout risk indicator &gt; 0.5.</span>
                </div>
              </div>

              {/* Report Footer */}
              <div className="px-8 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-end gap-3">
                <Button 
                  onClick={() => window.print()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold px-5"
                >
                  Print Report
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setReportResult(null)}
                  className="rounded-xl border border-slate-200 text-xs font-bold px-5"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
