export const ImprovementPlan = () => {
  return (
    <div className="bg-white rounded-lg border border-blue-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Agent Improvement Plan
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Agent</span>
              <span className="text-sm font-medium text-gray-900">Laura</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Avg Handle Time</span>
              <span className="text-sm font-bold text-amber-600">5.8 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Target</span>
              <span className="text-sm font-medium text-gray-900">4.5 min</span>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Shall I schedule a quick refresher on call-flow optimization?
          </p>
        </div>
      </div>
    </div>
  );
};
