import { Zap } from "lucide-react";

export const LoyaltyRetentionFollowup = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Zap className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-gray-900 mb-3">Recommended Actions:</p>
          <div className="space-y-2 mb-3">
            <div className="bg-gray-50 rounded-lg p-2">
              <p className="text-xs text-gray-700">
                1. Enable proactive post-service SMS for top 10% repeat
                customers
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-2">
              <p className="text-xs text-gray-700">
                2. Simplify offer messaging
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Want me to implement both?</p>
        </div>
      </div>
    </div>
  );
};
