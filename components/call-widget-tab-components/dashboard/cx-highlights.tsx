import { AlertTriangle, CheckCircle2 } from "lucide-react";

export const CxHighlights = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Customer Experience Highlights
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between p-2 bg-emerald-50 rounded">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-gray-700">
                  Speed of appointments
                </span>
              </div>
              <span className="text-xs font-bold text-emerald-600">37%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-emerald-50 rounded">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-gray-700">Friendly staff</span>
              </div>
              <span className="text-xs font-bold text-emerald-600">29%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-emerald-50 rounded">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                <span className="text-xs text-gray-700">
                  Transparent pricing
                </span>
              </div>
              <span className="text-xs font-bold text-emerald-600">17%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-red-50 rounded">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-3 w-3 text-red-600" />
                <span className="text-xs text-gray-700">Hold time</span>
              </div>
              <span className="text-xs font-bold text-red-600">12%</span>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            CX Pulse dashboard available on request.
          </p>
        </div>
      </div>
    </div>
  );
};
