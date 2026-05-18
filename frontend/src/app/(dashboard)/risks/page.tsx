"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { AlertCircle, ShieldAlert, Sparkles, Send, BellRing, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function RisksPage() {
  const [atRiskStudents, setAtRiskStudents] = useState<any[]>([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/v1/students").then((res) => {
      // Filter out high-risk students (risk_score > 0.4)
      const highRisk = res.data.filter((s: any) => s.risk_score > 0.4);
      setAtRiskStudents(highRisk);
    });
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Header Widget */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
            <AlertCircle className="text-rose-600 w-8 h-8 animate-pulse"/> AI Dropout Risk Center
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Monitor students with high attrition risk, and launch instant conversational workflows.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-150">
          <Sparkles className="w-3.5 h-3.5" />
          <span>XGBoost Classifier Active</span>
        </div>
      </div>

      {/* Main warning card banner */}
      <Card className="rounded-3xl border-rose-100 dark:border-rose-950 bg-rose-50/30 dark:bg-rose-950/10 shadow-sm p-6 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="flex items-center gap-4 z-10">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center text-rose-600 dark:text-rose-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-950 dark:text-white text-base">At-Risk Intervention Needed</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              We identified {atRiskStudents.length} students displaying early disengagement metrics. Run automated workflows to prevent drops.
            </p>
          </div>
        </div>
        <Button className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold shadow-sm z-10 shrink-0 gap-2">
          <BellRing className="w-4 h-4" /> Trigger Global Workflows
        </Button>
      </Card>

      {/* Flagged Students List */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/80 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
            <TableRow>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Student</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">AI Risk Score</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Contributing Indicators</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Automation Interventions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {atRiskStudents.length > 0 ? (
              atRiskStudents.map((student) => (
                <TableRow key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/40">
                  <TableCell className="px-6 py-5">
                    <div className="font-bold text-slate-700 dark:text-slate-200">{student.first_name} {student.last_name}</div>
                    <div className="text-[10px] font-medium text-slate-400 mt-0.5">{student.email}</div>
                  </TableCell>
                  <TableCell className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-rose-600">{(student.risk_score * 100).toFixed(0)}%</span>
                      <div className="w-24 bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-rose-500 h-full rounded-full" 
                          style={{ width: `${student.risk_score * 100}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-5">
                    <div className="flex flex-wrap gap-1.5">
                      {student.risk_score > 0.7 ? (
                        <>
                          <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 text-[9px] font-bold border border-rose-100">Low Attendance</span>
                          <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 text-[9px] font-bold border border-rose-100">Zero Grades</span>
                        </>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 text-[9px] font-bold border border-amber-100">Low Login Activity</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="rounded-lg text-[10px] font-bold border-slate-200 hover:bg-slate-50 gap-1 px-2.5 py-1">
                        <Send className="w-3 h-3 text-indigo-500" /> Send Email
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-lg text-[10px] font-bold border-slate-200 hover:bg-slate-50 gap-1 px-2.5 py-1">
                        <PhoneCall className="w-3 h-3 text-emerald-500" /> Call Parent
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-sm text-slate-400 font-medium">
                  No high-risk students detected. Exceptional job!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
