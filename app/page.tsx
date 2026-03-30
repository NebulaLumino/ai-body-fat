"use client";

import { useState } from "react";

export default function BodyFatPage() {
  const [form, setForm] = useState({
    method: "visual",
    gender: "male",
    weight: "",
    waist: "",
    neck: "",
    height: "",
    hip: "",
    visualDescription: "",
    timeline: "",
    goals: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(330, 70%, 55%)" }}>
            Body Fat % Estimator & Visual Tracker
          </h1>
          <p className="text-gray-400 text-lg">
            Estimate your body fat percentage and get a visual progress tracking framework.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Estimation Method</label>
              <select
                name="method"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors"
                value={form.method}
                onChange={handleChange}
              >
                <option value="visual">Visual Description</option>
                <option value="usnavy">US Navy Measurements</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
              <select
                name="gender"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          {(form.method === "usnavy" || form.method === "both") && (
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                  placeholder="e.g. 78"
                  value={form.weight}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Waist (cm)</label>
                <input
                  type="number"
                  name="waist"
                  className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                  placeholder="e.g. 84"
                  value={form.waist}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Neck (cm)</label>
                <input
                  type="number"
                  name="neck"
                  className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                  placeholder="e.g. 38"
                  value={form.neck}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          {form.method === "usnavy" && form.gender === "female" && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hip (cm)</label>
              <input
                type="number"
                name="hip"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                placeholder="e.g. 95"
                value={form.hip}
                onChange={handleChange}
              />
            </div>
          )}

          {(form.method === "visual" || form.method === "both") && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Visual Description</label>
              <textarea
                required
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                rows={3}
                placeholder="Describe current appearance: e.g. Can see top 4 abs, some belly fat at sides, love handles visible when sitting..."
                value={form.visualDescription}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tracking Timeline</label>
              <input
                type="text"
                name="timeline"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                placeholder="e.g. Started 6 months ago, have been dieting for 8 weeks..."
                value={form.timeline}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Body Fat Goal</label>
              <input
                type="text"
                name="goals"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 transition-colors"
                placeholder="e.g. Target 15% for abs visibility"
                value={form.goals}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(330, 70%, 55%)" }}
          >
            {loading ? "Estimating Body Fat..." : "Estimate Body Fat % & Generate Tracker"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Body Fat Estimate & Tracking Framework</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Estimates are approximate. For accurate body composition, use DEXA scans or bioimpedance analysis.
        </p>
      </div>
    </div>
  );
}
