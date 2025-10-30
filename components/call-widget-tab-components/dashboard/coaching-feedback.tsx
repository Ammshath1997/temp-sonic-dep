export const CoachingFeedback = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Weekly Coaching Summary
          </p>
          <div className="space-y-2 mb-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Empathy Tone</span>
                <span className="text-sm font-bold text-emerald-600">82%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: "82%" }}
                />
              </div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Upsell Rate</span>
                <span className="text-sm font-bold text-amber-600">14%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: "70%" }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Target: 20%</p>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <p className="text-xs text-blue-900">
              <span className="font-medium">Suggestion:</span> Micro-training on
              proactive offers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
