"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Users, Plus, ShieldCheck } from "lucide-react";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/v1/students").then(res => setStudents(res.data));
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Header Widget */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
            <Users className="text-indigo-600 w-8 h-8"/> Student Directory
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Manage your enrolled students and monitor AI dropout prediction algorithms.
          </p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow-sm gap-2">
          <Plus className="w-4 h-4"/> Add Student
        </Button>
      </div>

      {/* Main Table Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/80 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
            <TableRow>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">ID</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">First Name</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Last Name</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Email Address</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Phone Number</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">AI Risk Analysis</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length > 0 ? (
              students.map((student) => (
                <TableRow key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/40">
                  <TableCell className="px-6 py-4 font-semibold text-slate-400 text-xs">{student.id}</TableCell>
                  <TableCell className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200">{student.first_name}</TableCell>
                  <TableCell className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200">{student.last_name}</TableCell>
                  <TableCell className="px-6 py-4 text-xs font-semibold text-slate-500">{student.email}</TableCell>
                  <TableCell className="px-6 py-4 text-xs font-semibold text-slate-500">{student.phone || "N/A"}</TableCell>
                  <TableCell className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${student.risk_score > 0.5 ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                      {(student.risk_score * 100).toFixed(0)}% Risk Score
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <span className="text-xs font-semibold text-slate-500">
                      {student.is_active ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-sm text-slate-400 font-medium">
                  No student records found. Check backend connection.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
