import { Target } from "lucide-react";

export const RegionalKpisFollowup = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Target className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-gray-900 mb-2">
            Analysis suggests higher Finance call volume (+19%).
          </p>
          <p className="text-sm text-gray-600">
            I can enable predictive triage to balance load between Finance and
            Service queues.
          </p>
        </div>
      </div>
    </div>
  );
};
