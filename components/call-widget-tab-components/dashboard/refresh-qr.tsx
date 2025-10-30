export const RefreshQr = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Location QR Code Generated
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Location</span>
              <span className="text-xs font-medium text-gray-900">
                Chevrolet New York
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">QR Type</span>
              <span className="text-xs font-medium text-gray-900">
                Google Maps
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Would you like me to email it to the marketing team?
          </p>
        </div>
      </div>
    </div>
  );
};
