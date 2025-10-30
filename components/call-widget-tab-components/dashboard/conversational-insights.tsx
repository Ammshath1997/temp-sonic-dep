export const ConversationalInsights = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Conversational Insights by Vehicle Model
          </p>
          <p className="text-xs text-gray-600 mb-3">
            Analyzed 2,300 calls mentioning vehicles
          </p>
          <div className="space-y-2 mb-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  Silverado
                </span>
                <span className="text-sm font-bold text-emerald-600">+0.7</span>
              </div>
              <p className="text-xs text-gray-600">
                Sentiment rose during ‘Autumn Sale’ due to pricing transparency
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-900">
                  Models with Limited Stock
                </span>
                <span className="text-sm font-bold text-blue-600">-0.4</span>
              </div>
              <p className="text-xs text-gray-600">
                Sentiment fell for models with limited stock availability
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Suggest syncing promotional timing with live inventory to prevent
            negative perception.
          </p>
        </div>
      </div>
    </div>
  );
};
