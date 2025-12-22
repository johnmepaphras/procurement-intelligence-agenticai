import { BuyerFeedbackPanel } from "@/components/feedback/BuyerFeedbackPanel";

export default function Feedback() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Buyer Feedback</h1>
        <p className="text-muted-foreground mt-1">
          Provide feedback to improve AI consolidation recommendations
        </p>
      </div>

      <BuyerFeedbackPanel />
    </div>
  );
}
