import { Shield } from "lucide-react";

export const AnomalyReportFollowup = () => {
  return (
    <div className="bg-white rounded-lg border border-red-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
          <Shield className="h-4 w-4 text-red-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Chicago API Timeout - Critical
          </p>
          <p className="text-sm text-gray-600 mb-2">
            May cause service failures within 2 hours.
          </p>
          <p className="text-sm text-gray-700">Deploy redundant node?</p>
        </div>
      </div>
    </div>
  );
};
