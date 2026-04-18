import React from "react";
import { Link } from "react-router-dom";
import { courseData } from "../course-data";
import { PlayCircle } from "lucide-react";

export default function RoadMapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Your Learning Path
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Master Korean step-by-step. Follow the roadmap to achieve your TOPIK
          goals.
        </p>
      </div>

      <div className="space-y-16">
        {courseData.map((phase, phaseIdx) => (
          <div key={phase.id} className="relative">
            {/* Phase Header */}
            <div className="mb-8">
              <span className="text-sm font-bold tracking-wider text-indigo-600 uppercase">
                Phase {phaseIdx + 1}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
                {phase.title.split(": ")[1] || phase.title}
              </h2>
              <p className="text-slate-600 mt-2 text-lg">{phase.description}</p>
            </div>

            {/* Lectures Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {phase.lectures.map((lecture) => (
                <Link
                  key={lecture.id}
                  to={`/lesson/${lecture.id}`}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer flex flex-col h-full block"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                      <PlayCircle size={28} />
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full uppercase tracking-wide">
                      {lecture.part}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {lecture.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-auto pt-4">
                    {lecture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
