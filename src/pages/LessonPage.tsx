import React, { useState, useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { courseData } from "../course-data";
import { Lecture, QuizQuestion } from "../types";
import {
  BookOpen,
  CheckCircle,
  FileText,
  CheckSquare,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<
    "reading" | "vocabulary" | "grammar" | "exercise"
  >("reading");
  const [showTranslation, setShowTranslation] = useState(false);

  // Find the lecture from the course data
  const lecture = useMemo(() => {
    for (const phase of courseData) {
      const found = phase.lectures.find((l) => l.id === id);
      if (found) return found;
    }
    return null;
  }, [id]);

  if (!lecture) {
    return <Navigate to="/" replace />;
  }

  const tabs = [
    { id: "reading", label: "Reading", icon: BookOpen },
    { id: "vocabulary", label: "Vocabulary", icon: FileText },
    { id: "grammar", label: "Grammar", icon: FileText },
    { id: "exercise", label: "Exercises", icon: CheckSquare },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <Link
          to="/"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-bold mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Roadmap
        </Link>
        <div>
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">
            {lecture.part}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2 tracking-tight">
            {lecture.title}
          </h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible gap-3 pb-4 md:pb-0 sticky top-24">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-base font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  <Icon size={22} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10 min-h-[60vh]">
          {activeTab === "reading" && (
            <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen size={18} /> Reading Passage
                </h3>
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-2xl leading-relaxed text-slate-900 font-medium break-keep">
                  <ReactMarkdown
                    components={{
                      h2: ({ node, ...props }) => (
                        <h2
                          className="text-3xl font-bold mb-6 text-slate-900"
                          {...props}
                        />
                      ),
                      h3: ({ node, ...props }) => (
                        <h3
                          className="text-2xl font-bold mb-4 text-slate-900"
                          {...props}
                        />
                      ),
                      strong: ({ node, ...props }) => (
                        <strong
                          className="font-bold text-indigo-700"
                          {...props}
                        />
                      ),
                      p: ({ node, ...props }) => (
                        <p className="mb-4 last:mb-0" {...props} />
                      ),
                    }}
                  >
                    {lecture.readingContent}
                  </ReactMarkdown>
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                    Vietnamese Translation
                  </h3>
                  <button
                    onClick={() => setShowTranslation(!showTranslation)}
                    className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg"
                  >
                    {showTranslation ? (
                      <>
                        <EyeOff size={16} /> Hide
                      </>
                    ) : (
                      <>
                        <Eye size={16} /> Show
                      </>
                    )}
                  </button>
                </div>
                {showTranslation && (
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 animate-in fade-in slide-in-from-top-2 duration-200 text-lg text-slate-700 leading-relaxed">
                    <ReactMarkdown
                      components={{
                        h2: ({ node, ...props }) => (
                          <h2
                            className="text-xl font-bold mb-4 text-slate-900"
                            {...props}
                          />
                        ),
                        h3: ({ node, ...props }) => (
                          <h3
                            className="text-lg font-bold mb-3 text-slate-900"
                            {...props}
                          />
                        ),
                        strong: ({ node, ...props }) => (
                          <strong
                            className="font-bold text-indigo-700"
                            {...props}
                          />
                        ),
                        p: ({ node, ...props }) => (
                          <p className="mb-4 last:mb-0" {...props} />
                        ),
                      }}
                    >
                      {lecture.vietnameseMeaningPassage}
                    </ReactMarkdown>
                  </div>
                )}
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                  Key Takeaways
                </h3>
                <ul className="space-y-3">
                  {lecture.keyTakeaways.map((takeaway, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-white border border-slate-200 p-4 rounded-xl shadow-sm"
                    >
                      <CheckCircle
                        size={24}
                        className="text-emerald-500 flex-shrink-0"
                      />
                      <span className="font-medium text-slate-800 text-lg">
                        {takeaway}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {lecture.readingQuestions &&
                lecture.readingQuestions.length > 0 && (
                  <section className="pt-6 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                      <CheckSquare size={18} /> Reading Comprehension
                    </h3>
                    <div className="space-y-6">
                      {lecture.readingQuestions.map((exercise, idx) => (
                        <div key={exercise.id}>
                          <ExerciseItem exercise={exercise} index={idx} />
                        </div>
                      ))}
                    </div>
                  </section>
                )}
            </div>
          )}

          {activeTab === "vocabulary" && (
            <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                <FileText size={18} /> Vocabulary List
              </h3>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm">
                        <th className="px-6 py-4 font-bold uppercase tracking-wider w-12 text-center">
                          #
                        </th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">
                          Word
                        </th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">
                          Pronunciation
                        </th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">
                          Meaning
                        </th>
                        <th className="px-6 py-4 font-bold uppercase tracking-wider">
                          Example
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {lecture.vocabulary.map((vocab, index) => (
                        <tr
                          key={vocab.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-6 py-5 text-slate-400 font-medium text-center">
                            {index + 1}
                          </td>
                          <td className="px-6 py-5 text-xl font-bold text-indigo-600">
                            {vocab.word}
                          </td>
                          <td className="px-6 py-5 text-slate-500 font-mono text-sm">
                            [{vocab.ipa}]
                          </td>
                          <td className="px-6 py-5">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                              {vocab.type}
                            </span>
                          </td>
                          <td className="px-6 py-5 font-bold text-slate-900 text-lg">
                            {vocab.meaning}
                          </td>
                          <td className="px-6 py-5 text-slate-600 italic">
                            {vocab.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "grammar" && (
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                <FileText size={18} /> Grammar Points
              </h3>
              {lecture.grammars.map((grammar) => (
                <div
                  key={grammar.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                >
                  <div className="bg-indigo-600 px-6 py-5">
                    <h4 className="text-2xl font-bold text-white">
                      {grammar.title}
                    </h4>
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="text-slate-800 text-lg mb-8 leading-relaxed">
                      <ReactMarkdown
                        components={{
                          h2: ({ node, ...props }) => (
                            <h2
                              className="text-2xl font-bold mt-6 mb-4 text-slate-900"
                              {...props}
                            />
                          ),
                          h3: ({ node, ...props }) => (
                            <h3
                              className="text-xl font-bold mt-5 mb-3 text-slate-900"
                              {...props}
                            />
                          ),
                          strong: ({ node, ...props }) => (
                            <strong
                              className="font-bold text-indigo-700"
                              {...props}
                            />
                          ),
                          p: ({ node, ...props }) => (
                            <p className="mb-4 last:mb-0" {...props} />
                          ),
                          ul: ({ node, ...props }) => (
                            <ul
                              className="list-disc pl-6 mb-4 space-y-2"
                              {...props}
                            />
                          ),
                          li: ({ node, ...props }) => <li {...props} />,
                        }}
                      >
                        {grammar.explanation}
                      </ReactMarkdown>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Examples
                      </h5>
                      {grammar.examples.map((example, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 border-l-4 border-indigo-500 p-5 rounded-r-xl text-slate-800 font-medium text-lg"
                        >
                          <ReactMarkdown
                            components={{
                              strong: ({ node, ...props }) => (
                                <strong
                                  className="font-bold text-indigo-700"
                                  {...props}
                                />
                              ),
                              p: ({ node, ...props }) => (
                                <p className="m-0" {...props} />
                              ),
                            }}
                          >
                            {example}
                          </ReactMarkdown>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "exercise" && (
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                <CheckSquare size={18} /> Practice Exercises
              </h3>

              {lecture.exercises.map((exercise, idx) => (
                <div key={exercise.id}>
                  <ExerciseItem exercise={exercise} index={idx} />
                </div>
              ))}

              {lecture.exerciseGroups && lecture.exerciseGroups.length > 0 && (
                <div className="mt-12 space-y-8">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 border-t border-slate-100 pt-8">
                    <FileText size={18} /> Group Questions
                  </h3>
                  {lecture.exerciseGroups.map((group, groupIdx) => (
                    <div
                      key={group.id}
                      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm"
                    >
                      <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <BookOpen size={20} className="text-indigo-600" />{" "}
                        Passage {groupIdx + 1}
                      </h4>
                      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 mb-8 text-lg leading-relaxed text-slate-800">
                        <ReactMarkdown
                          components={{
                            p: ({ node, ...props }) => (
                              <p className="mb-4 last:mb-0" {...props} />
                            ),
                            strong: ({ node, ...props }) => (
                              <strong
                                className="font-bold text-indigo-700"
                                {...props}
                              />
                            ),
                          }}
                        >
                          {group.passage}
                        </ReactMarkdown>
                      </div>

                      <div className="space-y-8">
                        {group.questions.map((exercise, idx) => (
                          <div
                            key={exercise.id}
                            className="pt-8 border-t border-slate-100 first:pt-0 first:border-0"
                          >
                            <ExerciseItem
                              exercise={exercise}
                              index={idx}
                              hideContainer={true}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ExerciseItem({
  exercise,
  index,
  hideContainer = false,
}: {
  exercise: QuizQuestion;
  index: number;
  hideContainer?: boolean;
}) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (optionId: string) => {
    if (showResult) return;
    setSelectedOption(optionId);
  };

  const checkAnswer = () => {
    if (selectedOption) {
      setShowResult(true);
    }
  };

  const isCorrect = selectedOption === exercise.correctOptionId;

  return (
    <div
      className={
        hideContainer
          ? ""
          : "bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm"
      }
    >
      <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 flex items-start gap-3">
        <span className="text-indigo-600 flex-shrink-0">Q{index + 1}.</span>
        <span className="leading-relaxed">{exercise.question}</span>
      </h4>

      <div className="space-y-4 mb-8">
        {exercise.options.map((option) => {
          let buttonClass =
            "w-full text-left p-5 rounded-xl border-2 transition-all font-semibold text-lg ";

          if (showResult) {
            if (option.id === exercise.correctOptionId) {
              buttonClass +=
                "bg-emerald-50 border-emerald-500 text-emerald-900";
            } else if (option.id === selectedOption) {
              buttonClass += "bg-rose-50 border-rose-500 text-rose-900";
            } else {
              buttonClass +=
                "border-slate-100 text-slate-400 bg-slate-50 opacity-50";
            }
          } else if (option.id === selectedOption) {
            buttonClass +=
              "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm";
          } else {
            buttonClass +=
              "border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50";
          }

          return (
            <button
              key={option.id}
              className={buttonClass}
              onClick={() => handleSelect(option.id)}
              disabled={showResult}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      {!showResult ? (
        <button
          onClick={checkAnswer}
          disabled={!selectedOption}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl transition-colors text-lg shadow-sm"
        >
          Check Answer
        </button>
      ) : (
        <div
          className={`p-6 rounded-xl mt-6 border ${isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}
        >
          <div
            className={`flex items-center gap-3 mb-3 font-bold text-xl ${isCorrect ? "text-emerald-700" : "text-rose-700"}`}
          >
            <CheckCircle size={28} />
            <span>
              {isCorrect
                ? "Correct! Great job."
                : "Incorrect. Try reviewing the lesson."}
            </span>
          </div>
          <p className="text-slate-700 text-lg leading-relaxed">
            <strong className="font-bold text-slate-900">Explanation:</strong>{" "}
            {exercise.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
