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
import { Activity, Plus, Filter } from "lucide-react";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/v1/inquiries").then(res => setInquiries(res.data));
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Header Widget */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
            <Activity className="text-indigo-600 w-8 h-8"/> Inquiry Pipeline
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Track leads, analyze conversion scores, and optimize enrollment pathways using AI models.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-slate-200 text-xs font-bold gap-2">
            <Filter className="w-3.5 h-3.5" /> Filters
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow-sm gap-2">
            <Plus className="w-4 h-4"/> New Inquiry
          </Button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/80 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
            <TableRow>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">ID</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Student Name</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Email Address</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Course Interest</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">AI Conversion Score</TableHead>
              <TableHead className="font-bold text-[10px] text-slate-400 uppercase tracking-wider px-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.length > 0 ? (
              inquiries.map((inq) => (
                <TableRow key={inq.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/40">
                  <TableCell className="px-6 py-4 font-semibold text-slate-400 text-xs">{inq.id}</TableCell>
                  <TableCell className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200">{inq.student_name}</TableCell>
                  <TableCell className="px-6 py-4 text-xs font-semibold text-slate-500">{inq.contact_email}</TableCell>
                  <TableCell className="px-6 py-4 text-xs font-bold text-slate-600 dark:text-slate-300">{inq.course_interest}</TableCell>
                  <TableCell className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${inq.conversion_score > 0.7 ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-amber-50 text-amber-700 border border-amber-100'}`}>
                      {(inq.conversion_score * 100).toFixed(0)}% Conversion
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 px-2.5 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      {inq.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-sm text-slate-400 font-medium">
                  No inquiries found. Check backend connection.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
