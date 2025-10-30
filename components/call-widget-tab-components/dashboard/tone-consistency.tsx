export const ToneConsistency = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Tone Consistency Analysis
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <p className="text-xs text-gray-600 mb-2">
              From 50 calls analyzed:
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700">Steady tone</span>
                <span className="text-sm font-bold text-emerald-600">
                  44 calls
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700">
                  Mid-call frustration spikes
                </span>
                <span className="text-sm font-bold text-red-600">6 calls</span>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <p className="text-xs text-blue-900">
              <span className="font-medium">Recommendation:</span> Add
              mid-script empathy prompt to service flow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
