import {
  AlertCircle,
  Bot,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

export const SentimentPrediction = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-3">
            Sentiment Prediction Report — Past 60 Days
          </p>

          <div className="bg-blue-50 rounded-lg p-3 mb-3 border border-blue-200">
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-700 mb-2">
                  Overall trend: Customer sentiment has increased steadily from{" "}
                  <span className="font-bold text-blue-700">7.8</span> to{" "}
                  <span className="font-bold text-blue-700">8.4</span>, showing
                  a net improvement of{" "}
                  <span className="font-bold text-blue-700">+0.6 points</span>.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 mb-3">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <Users className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  Recurring User Behavior
                </p>
              </div>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                This information keeps recurring with users: pricing
                transparency and service turnaround times appear in{" "}
                <span className="font-bold text-purple-700">46%</span> of
                positive mentions.
              </p>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                New York callers highlight quick updates during service
                follow-ups as a key driver of satisfaction.
              </p>
              <p className="text-xs text-gray-700 ml-6">
                Customers receiving personalized summaries at call end rate
                sentiment{" "}
                <span className="font-bold text-purple-700">
                  1.2 points higher
                </span>{" "}
                on average.
              </p>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <Target className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  Client Behavioral Insights
                </p>
              </div>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Most clients show wait-and-see behavior before committing to
                test drives; especially in Finance or Lease discussions.
              </p>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Clients mentioning promotions have a{" "}
                <span className="font-bold text-indigo-700">32%</span> higher
                conversion likelihood on follow-up within 48 hours.
              </p>
              <p className="text-xs text-gray-700 ml-6">
                Frequent request: "Can I get this offer applied to another
                model?" indicating cross-model promotion potential.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <Bot className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  AI Assistant Performance Review
                </p>
              </div>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Sales Assistant excelled in lead nurturing with{" "}
                <span className="font-bold text-green-700">89%</span> positive
                tone detection and{" "}
                <span className="font-bold text-green-700">94%</span> response
                coherence.
              </p>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Call Assistant had{" "}
                <span className="font-bold text-green-700">98%</span> accuracy
                in greetings but struggled with finance queries (
                <span className="font-bold text-amber-700">68%</span> correct
                context match).
              </p>
              <p className="text-xs text-gray-700 ml-6">
                Empathetic closing tone raised customer appreciation phrases by{" "}
                <span className="font-bold text-green-700">22%</span>.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  Improvement Opportunities
                </p>
              </div>
              <ul className="text-xs text-gray-700 list-disc list-inside space-y-1 ml-6">
                <li>
                  Finance script clarity needs enhancement:{" "}
                  <span className="font-bold text-amber-700">17%</span> asked
                  for rate re-explanations.
                </li>
                <li>
                  Post-call survey adoption remains below 60%, affecting
                  long-term sentiment accuracy.
                </li>
                <li>
                  Cross-store feedback from Los Angeles is not yet integrated
                  into New York predictions.
                </li>
              </ul>
              <p className="text-xs text-gray-700 mt-2 ml-6">
                Suggestion: Enable adaptive script tuning for Finance Assistant
                based on user confusion markers.
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  Failure & System Gaps
                </p>
              </div>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Call Assistant failed on{" "}
                <span className="font-bold text-red-700">8%</span> of calls
                involving multi-part queries on financing and inventory.
              </p>
              <p className="text-xs text-gray-700 ml-6">
                Root cause identified: AI routed to Finance before inventory
                lookup completed.
              </p>
              <p className="text-xs text-gray-700 mt-2 ml-6">
                Temporary fix: Proposed workflow adjustment for sequential query
                handling with 1.5s context handoff delay.
              </p>
            </div>

            <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-3">
              <div className="flex items-start gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium text-gray-900">
                  Forecast & Recommendations
                </p>
              </div>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Predicted sentiment for next 14 days:{" "}
                <span className="font-bold text-cyan-700">8.6 (+0.2)</span> if
                queue time &lt; 4 minutes.
              </p>
              <p className="text-xs text-gray-700 mb-1 ml-6">
                Standardizing post-call empathy scripts across stores may uplift
                sentiment to{" "}
                <span className="font-bold text-cyan-700">8.8 (+0.4)</span>.
              </p>
              <p className="text-xs text-gray-700 ml-6">
                Recommend linking Service queue AI with Inventory API for
                unified availability context, expecting 12% faster responses and
                0.3 sentiment gains.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium">AI Summary:</p>
            <p className="text-xs text-gray-700">
              Customer sentiment is trending upward. Pricing transparency and
              empathetic communication remain top drivers. AI Assistants excel
              in conversational flow but need improvement in cross-domain query
              handling. Sequential query fix will be tested with a follow-up
              snapshot in 72 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
