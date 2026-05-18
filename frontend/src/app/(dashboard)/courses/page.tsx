"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Clock, Users, Plus, Star, X, User, Check, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CoursesPage() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Fine Arts & Classical Drawing",
      duration: "12 Weeks",
      students: 48,
      instructor: "Master Elena Rostova",
      rating: 4.9,
      category: "Art Academy",
      color: "from-amber-500 to-orange-600",
    },
    {
      id: 2,
      title: "Advanced Digital Illustration",
      duration: "8 Weeks",
      students: 32,
      instructor: "Marcus Aurelius",
      rating: 4.8,
      category: "Digital Arts",
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: 3,
      title: "Mathematics Olympiad Prep",
      duration: "16 Weeks",
      students: 64,
      instructor: "Dr. Albert Stein",
      rating: 5.0,
      category: "Tuition Center",
      color: "from-emerald-500 to-teal-600",
    },
    {
      id: 4,
      title: "Scientific Coding & Physics Lab",
      duration: "10 Weeks",
      students: 28,
      instructor: "Prof. Sarah Connor",
      rating: 4.7,
      category: "Tuition Center",
      color: "from-purple-500 to-pink-600",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Art Academy");
  const [duration, setDuration] = useState("10 Weeks");
  const [instructor, setInstructor] = useState("");
  const [rating, setRating] = useState("5.0");

  const colors = [
    "from-amber-500 to-orange-600",
    "from-blue-500 to-indigo-600",
    "from-emerald-500 to-teal-600",
    "from-purple-500 to-pink-600",
    "from-rose-500 to-red-600",
    "from-cyan-500 to-blue-600",
  ];

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !instructor) return;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newCourse = {
      id: courses.length + 1,
      title,
      duration,
      students: 0, // Freshly created has 0 students
      instructor,
      rating: parseFloat(rating) || 5.0,
      category,
      color: randomColor,
    };

    setCourses([...courses, newCourse]);
    setIsModalOpen(false);

    // Reset Form
    setTitle("");
    setCategory("Art Academy");
    setDuration("10 Weeks");
    setInstructor("");
    setRating("5.0");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 relative min-h-[500px]">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
            <GraduationCap className="text-indigo-600 w-8 h-8"/> Course Portfolios
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Monitor active syllabus plans, student enrollment caps, and subject performance metrics.
          </p>
        </div>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow-sm gap-2"
        >
          <Plus className="w-4 h-4"/> Create Course
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <div className={`h-3 bg-gradient-to-r ${course.color}`} />
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-md">
                  {course.category}
                </span>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-bold">{course.rating.toFixed(1)}</span>
                </div>
              </div>
              <CardTitle className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors mt-2">
                {course.title}
              </CardTitle>
              <CardDescription className="text-slate-400 text-xs mt-1">
                Instructed by <span className="font-semibold text-slate-600 dark:text-slate-300">{course.instructor}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 border-t border-slate-50 dark:border-slate-800/80 mt-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{course.students} Enrolled</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 p-0 hover:bg-transparent">
                Manage Syllabus &rarr;
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* POPUP MODAL (CREATE COURSE) */}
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
                  <h3 className="text-xl font-black text-slate-950 dark:text-white tracking-tight">Create New Course</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Register course details, curriculum structures, and allocate faculty leaders.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddCourse} className="p-8 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Course Title</label>
                  <div className="relative">
                    <Bookmark className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      required
                      type="text"
                      placeholder="Intro to Oil Painting & Pigments"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Faculty Instructor Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      required
                      type="text"
                      placeholder="Elena Rostova"
                      value={instructor}
                      onChange={(e) => setInstructor(e.target.value)}
                      className="pl-9 rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Syllabus Department</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Art Academy">Art Academy</option>
                      <option value="Digital Arts">Digital Arts</option>
                      <option value="Tuition Center">Tuition Center</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Duration</label>
                    <Input
                      required
                      type="text"
                      placeholder="10 Weeks"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">Initial Rating Score (1.0 to 5.0)</label>
                  <Input
                    required
                    type="number"
                    step="0.1"
                    min="1.0"
                    max="5.0"
                    placeholder="5.0"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="rounded-xl border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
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
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-5 text-xs font-bold flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" /> Save Course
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
