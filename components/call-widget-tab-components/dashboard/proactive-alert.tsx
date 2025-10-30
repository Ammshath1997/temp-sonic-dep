export const ProactiveAlert = () => {
  return (
    <div className="bg-white rounded-lg border border-red-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Alert: Chicago Abandonment Spike
          </p>
          <div className="bg-red-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Current Rate</span>
              <span className="text-sm font-bold text-red-600">12%</span>
            </div>
            <p className="text-xs text-gray-700">Likely cause: IVR lag</p>
          </div>
          <p className="text-sm text-gray-600">
            Reroute to Phoenix support temporarily?
          </p>
        </div>
      </div>
    </div>
  );
};
