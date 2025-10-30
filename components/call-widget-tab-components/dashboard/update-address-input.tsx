import { CheckCircle2 } from "lucide-react";

export const UpdateAddressInput = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-1">
            Store Address Updated
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-2">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-gray-600">New Address</span>
              <span className="font-medium text-gray-900">
                45 Broadway Ave, NYC
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Updated in configuration and synced with Google Maps.
          </p>
        </div>
      </div>
    </div>
  );
};
