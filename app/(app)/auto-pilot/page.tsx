"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Loader2 } from "lucide-react";

async function fetchPostData(url: string) {
  const res = await fetch("/api/analyze-post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch post data");
  }
  return res.json();
}

export default function AutoPilot() {
  const [postUrl, setPostUrl] = useState("");
  const [analysisData, setAnalysisData] = useState<any>({
    hr_email: "hr@exiliensoft.com",
    roles: ["Frontend Developer (1–2 yrs)"],
  });
  

  const mutation = useMutation({
    mutationFn: fetchPostData,
    onSuccess: (data) => {
      console.log("✅ API Response:", data);
      setAnalysisData(data);
    },
    onError: (error) => {
      console.error("❌ API Error:", error);
    },
  });

  const handleSubmit = () => {
    if (!postUrl.trim()) return;
    mutation.mutate(postUrl);
  };

  return (
    <div className="w-full flex justify-center items-center py-12 px-4">
      <div className="w-full max-w-2xl">
        {!analysisData ? (
          <div className="flex items-center rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden transition hover:shadow-xl">
            <input
              type="url"
              value={postUrl}
              onChange={(e) => setPostUrl(e.target.value)}
              placeholder="Paste LinkedIn post URL..."
              className="flex-1 px-5 py-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={mutation.isPending || !postUrl}
              className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-6 py-4 flex items-center justify-center disabled:opacity-50"
            >
              {mutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-gray-800">
              Available Roles
            </h2>
            {analysisData?.roles?.map((role: string, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <span className="text-gray-900 font-medium">{role}</span>
                <button
                  onClick={() => console.log(`Applying for: ${role}`)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm transition cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
