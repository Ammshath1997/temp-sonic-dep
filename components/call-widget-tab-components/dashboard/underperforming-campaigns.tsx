import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";

export const UnderperformingCampaigns = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Missed Calls & Callback Recovery
          </p>
          <div className="space-y-2 mb-3">
            <div className="bg-red-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  Missed Calls Last Week
                </span>
                <span className="text-sm font-bold text-red-600">213</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown className="h-3 w-3 text-red-600" />
                <span className="text-xs text-red-600">
                  High number to address
                </span>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  Callback Recovery Rate
                </span>
                <span className="text-sm font-bold text-blue-600">78%</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-3 w-3 text-blue-600" />
                <span className="text-xs text-blue-600">
                  Overall performance
                </span>
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  NYC Branch
                </span>
                <span className="text-sm font-bold text-purple-600">90%</span>
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  Chicago Branch
                </span>
                <span className="text-sm font-bold text-purple-600">62%</span>
              </div>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-3 w-3 text-amber-600" />
              <span className="text-xs font-medium text-gray-900">
                Recommendation
              </span>
            </div>
            <p className="text-xs text-gray-700">
              I can simulate the impact of automated callback flows for
              low-performing stores — want me to run that?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
