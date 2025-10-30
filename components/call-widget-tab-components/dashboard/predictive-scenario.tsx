export const PredictiveScenario = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Predictive Scenario: LA Extended Hours
          </p>
          <p className="text-xs text-gray-600 mb-3">
            If LA extends hours by 1 hour:
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between p-2 bg-emerald-50 rounded">
              <span className="text-xs text-gray-700">Wait time</span>
              <span className="text-xs font-bold text-emerald-600">↓ 22%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
              <span className="text-xs text-gray-700">Satisfaction</span>
              <span className="text-xs font-bold text-blue-600">+0.6 pts</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-amber-50 rounded">
              <span className="text-xs text-gray-700">Cost</span>
              <span className="text-xs font-bold text-amber-600">
                +$480/day
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Would you like to test this this weekend?
          </p>
        </div>
      </div>
    </div>
  );
};
