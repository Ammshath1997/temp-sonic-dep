export const LoyaltyRetention = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Loyalty Retention Analysis
          </p>
          <div className="bg-red-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Current Retention</span>
              <span className="text-sm font-bold text-red-600">76% (-4%)</span>
            </div>
          </div>
          <p className="text-xs font-medium text-gray-700 mb-2">
            Main Churn Factors:
          </p>
          <div className="space-y-1 mb-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Delayed callbacks</span>
              <span className="font-medium text-gray-900">32%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Unclear promo offers</span>
              <span className="font-medium text-gray-900">24%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
