import { Clock, Phone, TrendingUp } from "lucide-react";

export const CrossStoreTrends = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Call Handling Performance Insights
          </p>
          <div className="space-y-2 mb-3">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="h-3 w-3 text-purple-600" />
                <span className="text-xs font-medium text-gray-900">
                  Average Handle Time
                </span>
              </div>
              <p className="text-xs text-gray-700">
                Average handle time decreased{" "}
                <span className="font-bold">6%</span> in the last two weeks.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-3 w-3 text-blue-600" />
                <span className="text-xs font-medium text-gray-900">
                  Service Call Improvement
                </span>
              </div>
              <p className="text-xs text-gray-700">
                Most improvement seen in Service calls (
                <span className="font-bold">−0.4 min</span>).
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-3 w-3 text-blue-600" />
                <span className="text-xs font-medium text-gray-900">
                  Finance Call Duration
                </span>
              </div>
              <p className="text-xs text-gray-700">
                Finance still averages{" "}
                <span className="font-bold">5.3 min</span>.
              </p>
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <p className="text-xs text-emerald-900">
              <span className="font-medium">Recommendation:</span> Enable
              AI-guided call summaries to reduce Finance closure time by another{" "}
              <span className="font-bold">10%</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
