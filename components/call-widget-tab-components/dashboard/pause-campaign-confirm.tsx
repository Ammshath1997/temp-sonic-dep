import { CheckCircle2 } from "lucide-react";

export const PauseCampaignConfirm = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Campaign Paused
          </p>
          <p className="text-sm text-gray-600 mb-3">
            Silverado Loyalty Push has been paused across all 5 stores.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <p className="text-xs text-blue-900">
              Reminder scheduled to review inventory sync next Tuesday before
              resuming.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
