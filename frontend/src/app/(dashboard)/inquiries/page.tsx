"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity, Plus, Filter, X, User, Mail, Phone, GraduationCap, Check } from "lucide-react";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [courseInterest, setCourseInterest] = useState("Fine Arts & Classical Drawing");
  const [status, setStatus] = useState("New");
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/v1/inquiries");
      setInquiries(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleAddInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const payload = {
        student_name: studentName,
        parent_name: parentName || null,
        contact_email: contactEmail,
        contact_phone: contactPhone || null,
        course_interest: courseInterest,
        status: status,
      };

      await axios.post("http://127.0.0.1:8000/api/v1/inquiries/", payload);

      // Refresh list, close modal, and reset form
      await fetchInquiries();
      setIsModalOpen(false);
      setStudentName("");
      setParentName("");
      setContactEmail("");
      setContactPhone("");
      setCourseInterest("Fine Arts & Classical Drawing");
      setStatus("New");
    } catch (err: any) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 relative min-h-[500px]">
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
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow-sm gap-2"
          >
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

      {/* POPUP MODAL (NEW INQUIRY) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <div>
                  <h3 className="text-xl font-black text-slate-950 dark:text-white tracking-tight">Create New Lead</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Register new inquiries and automatically calculate lead conversion probability.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddInquiry} className="p-8 space-y-4">
                {error && (
                  <div className="p-3 text-xs font-semibold bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-100 dark:border-rose-900/30">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Student Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        required
                        type="text"
                        placeholder="John Connor"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Parent Name (Optional)</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        type="text"
                        placeholder="Sarah Connor"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      required
                      type="email"
                      placeholder="john.connor@gmail.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Contact Phone (Optional)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      type="text"
                      placeholder="+1 (555) 019-8839"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Course Interest</label>
                    <select
                      value={courseInterest}
                      onChange={(e) => setCourseInterest(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Fine Arts & Classical Drawing">Fine Arts & Drawing</option>
                      <option value="Advanced Digital Illustration">Digital Illustration</option>
                      <option value="Mathematics Olympiad Prep">Math Olympiad</option>
                      <option value="Scientific Coding & Physics Lab">Physics & Coding</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Initial Pipeline Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-xl border border-slate-200 text-xs font-bold"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-5 text-xs font-bold flex items-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Check className="w-4 h-4" /> Save Inquiry
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
