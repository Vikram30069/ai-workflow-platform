"use client";

import { useState } from "react";
import { GraduationCap, Clock, BookOpen, Users, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CoursesPage() {
  const [courses] = useState([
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

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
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
        <Button className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-5 shadow-sm gap-2">
          <Plus className="w-4 h-4"/> Create Course
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="rounded-2xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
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
    </div>
  );
}
