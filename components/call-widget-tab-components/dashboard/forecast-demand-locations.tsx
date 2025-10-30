import { MapPin } from "lucide-react";

export const ForecastDemandLocations = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
          <MapPin className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Top Priority Locations
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between p-2 bg-red-50 rounded">
              <span className="text-xs font-medium text-gray-900">
                1. New York
              </span>
              <span className="text-xs font-bold text-red-600">
                High Priority
              </span>
            </div>
            <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
              <span className="text-xs font-medium text-gray-900">
                2. Chicago
              </span>
              <span className="text-xs font-bold text-orange-600">
                High Priority
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            I can generate staffing plans and inventory suggestions.
          </p>
        </div>
      </div>
    </div>
  );
};
