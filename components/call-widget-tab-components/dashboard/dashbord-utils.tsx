import { TileType } from "@/components/chat-widget";
import { SentimentPrediction } from "./sentiment-prediction";
import { CrossStoreTrends } from "./cross-store-trends";
import { UnderperformingCampaigns } from "./underperforming-campaigns";
import { ForecastDemand } from "./forecast-demand";
import { ConversationalInsights } from "./conversational-insights";
import { UpdateAddress } from "./update-address";
import { ModifyWebsite } from "./modify-website";
import { RefreshQr } from "./refresh-qr";
import { RoutingRules } from "./routing-rules";
import { CoachingFeedback } from "./coaching-feedback";
import { VoiceSettings } from "./voice-settings";
import { CxHighlights } from "./cx-highlights";
import { ToneConsistency } from "./tone-consistency";
import { ImprovementPlan } from "./improvement-plan";
import { LoyaltyRetention } from "./loyalty-retention";
import { MorningBrief } from "./morning-brief";
import { ExecutiveSummary } from "./executive-summary";
import { PredictiveScenario } from "./predictive-scenario";
import { ProactiveAlert } from "./proactive-alert";
import { AnomalyReport } from "./anomaly-report";
import { ForecastDemandLocations } from "./forecast-demand-locations";
import { ForecastDemandGenerate } from "./forecast-demand-generate";
import { ConversationalInsightsSummary } from "./conversational-insights-summary";
import { UpdateAddressInput } from "./update-address-input";
import { ModifyWebsiteInput } from "./modify-website-input";
import { RefreshQrEmail } from "./refresh-qr-email";
import { VoiceSettingsPreview } from "./voice-settings-preview";
import { VoiceSettingsApply } from "./voice-settings-apply";
import { RoutingRulesOverflow } from "./routing-rules-overflow";
import { RegionalKpisFollowup } from "./regional-kpis-followup";
import { RegionalKpisEnable } from "./regional-kpis-enable";
import { InsightReportFollowup } from "./insight-report-followup";
import { PauseCampaignConfirm } from "./pause-campaign-confirm";
import { CallbackWorkflowConfirm } from "./callback-workflow-confirm";
import { ImprovementPlanConfirm } from "./improvement-plan-confirm";
import { LoyaltyRetentionFollowup } from "./loyalty-retention-followup";
import { LoyaltyRetentionImplement } from "./loyalty-retention-implement";
import { ProactiveAlertConfirm } from "./proactive-alert-confirm";
import { AnomalyReportFollowup } from "./anomaly-report-followup";
import { AnomalyReportDeploy } from "./anomaly-report-deploy";
import { Sparkles } from "lucide-react";

export const dashboardhandleConversation = (
  tileId: TileType,
  optionId: string,
  addMessage: any,
  setConversationContext: any
) => {
  if (tileId === "reports") {
    switch (optionId) {
      case "sentiment-prediction":
        addMessage("", "assistant", <SentimentPrediction />);
        break;

      case "cross-store-trends":
        addMessage("", "assistant", <CrossStoreTrends />);
        break;

      case "underperforming-campaigns":
        addMessage("", "assistant", <UnderperformingCampaigns />);
        break;

      case "forecast-demand":
        setConversationContext("forecast-demand-locations");
        addMessage("", "assistant", <ForecastDemand />);
        break;

      case "conversational-insights":
        setConversationContext("conversational-insights-summary");
        addMessage("", "assistant", <ConversationalInsights />);
        break;
    }
  } else if (tileId === "actions") {
    switch (optionId) {
      case "update-address":
        setConversationContext("update-address-input");
        addMessage("", "assistant", <UpdateAddress />);
        break;

      case "modify-website":
        setConversationContext("modify-website-input");
        addMessage("", "assistant", <ModifyWebsite />);
        break;

      case "refresh-qr":
        setConversationContext("refresh-qr-email");
        addMessage("", "assistant", <RefreshQr />);
        break;

      case "voice-settings":
        setConversationContext("voice-settings-preview");
        addMessage("", "assistant", <VoiceSettings />);
        break;

      case "routing-rules":
        setConversationContext("routing-rules-overflow");
        addMessage("", "assistant", <RoutingRules />);
        break;
    }
  } else if (tileId === "experience") {
    switch (optionId) {
      case "coaching-feedback":
        addMessage("", "assistant", <CoachingFeedback />);
        break;

      case "cx-highlights":
        addMessage("", "assistant", <CxHighlights />);
        break;

      case "tone-consistency":
        addMessage("", "assistant", <ToneConsistency />);
        break;

      case "improvement-plan":
        setConversationContext("improvement-plan-confirm");
        addMessage("", "assistant", <ImprovementPlan />);
        break;

      case "loyalty-retention":
        setConversationContext("loyalty-retention-followup");
        addMessage("", "assistant", <LoyaltyRetention />);
        break;
    }
  } else if (tileId === "intelligence") {
    switch (optionId) {
      case "morning-brief":
        addMessage("", "assistant", <MorningBrief />);
        break;

      case "executive-summary":
        addMessage("", "assistant", <ExecutiveSummary />);
        break;

      case "predictive-scenario":
        addMessage("", "assistant", <PredictiveScenario />);
        break;

      case "proactive-alert":
        setConversationContext("proactive-alert-confirm");
        addMessage("", "assistant", <ProactiveAlert />);
        break;

      case "anomaly-report":
        setConversationContext("anomaly-report-followup");
        addMessage("", "assistant", <AnomalyReport />);
        break;
    }
  }
};

export const dashboardHandleSendMessage = (
  inputValue: string,
  addMessage: any,
  setInputValue: any,
  showTypingIndicator: any,
  hideTypingIndicator: any,
  conversationContext: any,
  setConversationContext: any
) => {
  if (!inputValue.trim()) return;

  addMessage(inputValue, "user");
  const userInput = inputValue.toLowerCase();
  setInputValue("");

  showTypingIndicator();

  setTimeout(() => {
    hideTypingIndicator();

    if (
      conversationContext === "forecast-demand-locations" &&
      (userInput.includes("which") ||
        userInput.includes("location") ||
        userInput.includes("prepare"))
    ) {
      setConversationContext("forecast-demand-generate");
      addMessage("", "assistant", <ForecastDemandLocations />);
    } else if (
      conversationContext === "forecast-demand-generate" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <ForecastDemandGenerate />);
    } else if (
      conversationContext === "conversational-insights-summary" &&
      (userInput.includes("yes") ||
        userInput.includes("summarize") ||
        userInput.includes("alignment") ||
        userInput.includes("automate") ||
        userInput.includes("q4"))
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <ConversationalInsightsSummary />);
    } else if (
      conversationContext === "update-address-input" &&
      userInput.includes("broadway")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <UpdateAddressInput />);
    } else if (
      conversationContext === "modify-website-input" &&
      userInput.includes("www")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <ModifyWebsiteInput />);
    } else if (
      conversationContext === "refresh-qr-email" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <RefreshQrEmail />);
    } else if (
      conversationContext === "voice-settings-preview" &&
      userInput.includes("sample")
    ) {
      setConversationContext("voice-settings-apply");
      addMessage("", "assistant", <VoiceSettingsPreview />);
    } else if (
      conversationContext === "voice-settings-apply" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <VoiceSettingsApply />);
    } else if (
      conversationContext === "routing-rules-overflow" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <RoutingRulesOverflow />);
    }
    // Existing conversation contexts
    else if (
      conversationContext === "regional-kpis-followup" &&
      userInput.includes("causing")
    ) {
      setConversationContext("regional-kpis-enable");
      addMessage("", "assistant", <RegionalKpisFollowup />);
    } else if (
      conversationContext === "regional-kpis-enable" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <RegionalKpisEnable />);
    } else if (
      conversationContext === "insight-report-followup" &&
      userInput.includes("send")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <InsightReportFollowup />);
    } else if (
      conversationContext === "pause-campaign-confirm" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <PauseCampaignConfirm />);
    } else if (
      conversationContext === "callback-workflow-confirm" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <CallbackWorkflowConfirm />);
    } else if (
      conversationContext === "improvement-plan-confirm" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <ImprovementPlanConfirm />);
    } else if (
      conversationContext === "loyalty-retention-followup" &&
      userInput.includes("fix")
    ) {
      setConversationContext("loyalty-retention-implement");
      addMessage("", "assistant", <LoyaltyRetentionFollowup />);
    } else if (
      conversationContext === "loyalty-retention-implement" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <LoyaltyRetentionImplement />);
    } else if (
      conversationContext === "proactive-alert-confirm" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <ProactiveAlertConfirm />);
    } else if (
      conversationContext === "anomaly-report-followup" &&
      userInput.includes("critical")
    ) {
      setConversationContext("anomaly-report-deploy");
      addMessage("", "assistant", <AnomalyReportFollowup />);
    } else if (
      conversationContext === "anomaly-report-deploy" &&
      userInput.includes("yes")
    ) {
      setConversationContext(null);
      addMessage("", "assistant", <AnomalyReportDeploy />);
    } else {
      // Default response
      addMessage(
        "",
        "assistant",
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-900">
                I'm here to help! Please select a tile above or describe what
                you need assistance with.
              </p>
            </div>
          </div>
        </div>
      );
    }
  }, 1000);
};
