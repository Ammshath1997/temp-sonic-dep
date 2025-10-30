import { AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";

export const MorningBrief = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Daily Snapshot
          </p>
          <div className="space-y-2 mb-3">
            <div className="bg-blue-50 rounded-lg p-2">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-3 w-3 text-blue-600" />
                <span className="text-xs text-gray-600">Forecasted Calls</span>
              </div>
              <p className="text-sm font-bold text-blue-600">
                +11% (tire campaign)
              </p>
            </div>
            <div className="bg-red-50 rounded-lg p-2">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="h-3 w-3 text-red-600" />
                <span className="text-xs text-gray-600">Risk Alert</span>
              </div>
              <p className="text-sm font-bold text-red-600">LA latency +18%</p>
            </div>
            <div className="bg-emerald-50 rounded-lg p-2">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-gray-600">Action Taken</span>
              </div>
              <p className="text-xs text-gray-700">
                Added one floating agent 10 AM–1 PM for coverage
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
