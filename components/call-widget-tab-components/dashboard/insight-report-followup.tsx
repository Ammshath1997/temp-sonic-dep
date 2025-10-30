import { CheckCircle2 } from "lucide-react";

export const InsightReportFollowup = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Report Generated and Emailed
          </p>
          <p className="text-sm text-gray-600">
            Added next-week forecast with optimization tips for Finance response
            times.
          </p>
        </div>
      </div>
    </div>
  );
};
