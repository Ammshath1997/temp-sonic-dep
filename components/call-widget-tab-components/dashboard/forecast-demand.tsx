import { AlertTriangle } from "lucide-react";

export const ForecastDemand = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Service Demand Forecast
          </p>
          <div className="bg-blue-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">
                Notable Pattern Change
              </span>
              <span className="text-lg font-bold text-blue-600">+14%</span>
            </div>
            <p className="text-xs text-gray-700">
              Toyota calls now show a 14% rise in trade-in interest, while
              Chevrolet’s focus shifted to financing queries.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-3 w-3 text-orange-600" />
              <span className="text-xs font-medium text-gray-900">
                Predictive Model Status
              </span>
            </div>
            <p className="text-xs text-gray-700">
              Predictive retention model generated; early indicators show
              crossover intent highest among Malibu and Camry customers.
            </p>
          </div>
          <p className="text-sm text-gray-600">
            User Response: Yes, generate it.
          </p>
        </div>
      </div>
    </div>
  );
};
