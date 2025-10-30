export const VoiceSettings = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Voice Settings & Greeting Tone
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Current Greeting</span>
            </div>
            <p className="text-xs text-gray-900 italic mb-3">
              "Thank you for calling Capitol Chevrolet New York."
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Suggested Tone</span>
              <span className="text-xs font-medium text-blue-600">
                Warm + Concise Professional
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Would you like to preview three tone samples?
          </p>
        </div>
      </div>
    </div>
  );
};
