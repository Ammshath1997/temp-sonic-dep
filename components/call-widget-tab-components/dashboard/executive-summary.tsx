export const ExecutiveSummary = () => {
  return (
    <div className="bg-white rounded-lg border border-emerald-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Weekly Executive Summary Ready
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Volume</span>
              <span className="font-bold text-emerald-600">+9%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Sentiment</span>
              <span className="font-bold text-blue-600">8.5 (+0.2)</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Midwest</span>
              <span className="font-medium text-emerald-600">Up</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">California</span>
              <span className="font-medium text-amber-600">Backlog</span>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Slide deck sent to executive email.
          </p>
        </div>
      </div>
    </div>
  );
};
