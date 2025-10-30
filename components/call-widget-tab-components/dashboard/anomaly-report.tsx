export const AnomalyReport = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Real-Time Anomaly Report
          </p>
          <p className="text-xs text-gray-600 mb-2">
            Detected 3 anomalies today:
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-amber-50 rounded">
              <span className="text-xs text-gray-700">
                Dallas: Sentiment drop
              </span>
              <span className="text-xs font-medium text-amber-600">Medium</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-red-50 rounded">
              <span className="text-xs text-gray-700">
                Chicago: API timeout
              </span>
              <span className="text-xs font-medium text-red-600">Critical</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
              <span className="text-xs text-gray-700">LA: Queue rise</span>
              <span className="text-xs font-medium text-orange-600">
                Medium
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
