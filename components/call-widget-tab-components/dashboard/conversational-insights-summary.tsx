import { CheckCircle2 } from "lucide-react";

export const ConversationalInsightsSummary = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Connected promo scheduling
          </p>
          <p className="text-sm text-gray-600">
            Connected promo scheduling to real-time inventory APIs. I’ll alert
            when stock drops below campaign threshold.
          </p>
        </div>
      </div>
    </div>
  );
};
