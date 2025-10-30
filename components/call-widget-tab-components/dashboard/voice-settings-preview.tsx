import { Phone } from "lucide-react";

export const VoiceSettingsPreview = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Phone className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900 mb-2">
            Sample 2 Preview
          </p>
          <div className="bg-blue-50 rounded-lg p-3 mb-3">
            <p className="text-xs text-gray-900 italic">
              Neutral Friendly tone played
            </p>
          </div>
          <p className="text-sm text-gray-600">
            Do you want me to apply this for all stores?
          </p>
        </div>
      </div>
    </div>
  );
};
