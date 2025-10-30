export const RoutingRules = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Call Routing Configuration
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <p className="text-xs text-gray-600 mb-2">Current routing:</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700">Service</span>
                <span className="text-xs font-medium text-gray-900">
                  Main Queue
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700">Finance</span>
                <span className="text-xs font-medium text-gray-900">
                  Agent Desk
                </span>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Would you like to add a backup path for overflow calls?
          </p>
        </div>
      </div>
    </div>
  );
};
