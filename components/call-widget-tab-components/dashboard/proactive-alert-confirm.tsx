import { CheckCircle2 } from "lucide-react";

export const ProactiveAlertConfirm = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Rerouting Active
          </p>
          <p className="text-sm text-gray-600 mb-2">
            Active for 90 minutes. Real-time monitoring initiated.
          </p>
          <p className="text-xs text-gray-500">
            Will auto-revert if metrics normalize.
          </p>
        </div>
      </div>
    </div>
  );
};
