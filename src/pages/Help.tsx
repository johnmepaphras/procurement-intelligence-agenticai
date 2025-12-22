import { HelpCircle, Book, MessageCircle, Mail, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ_ITEMS = [
  {
    question: 'How does the AI consolidation work?',
    answer: 'ProcuraIQ analyzes purchase requisitions from all connected plants and groups them based on vendor capabilities, category similarity, delivery timing, and historical sourcing patterns. Each recommendation includes a confidence score and detailed rationale for transparency.',
  },
  {
    question: 'What does the confidence score mean?',
    answer: 'The confidence score (0-100%) indicates how certain the AI is about a consolidation recommendation. High confidence (80%+) means strong alignment across all factors. Medium (60-79%) suggests some uncertainty. Low (<60%) indicates the recommendation may need careful review.',
  },
  {
    question: 'Can I override AI recommendations?',
    answer: 'Yes, absolutely. ProcuraIQ is designed as a human-in-the-loop system. You can approve, reject, split, or merge consolidation groups. You can also exclude individual PRs from a group. All actions are logged for audit purposes.',
  },
  {
    question: 'How do approval thresholds work?',
    answer: 'Consolidations below the auto-approve threshold are automatically approved when a buyer confirms them. Consolidations above the manager threshold require explicit manager approval. These thresholds can be configured in Settings.',
  },
  {
    question: 'How does my feedback improve the AI?',
    answer: 'When you provide feedback on consolidations, the system captures your input along with the action you took. This data is used to improve future recommendations. The AI learns from patterns in your approvals, rejections, and modifications.',
  },
  {
    question: 'Who can see the audit trail?',
    answer: 'The audit trail is visible to Managers and Administrators only. It contains a complete history of all decisions, including AI confidence at decision time, user actions, and timestamps for compliance purposes.',
  },
];

export default function Help() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers and get assistance with ProcuraIQ
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Book className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold">Documentation</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Browse the complete user guide
            </p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <MessageCircle className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold">Live Chat</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Chat with our support team
            </p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Mail className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold">Email Support</h3>
            <p className="text-sm text-muted-foreground mt-1">
              support@procuraiq.com
            </p>
          </CardContent>
        </Card>
      </div>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Frequently Asked Questions
          </CardTitle>
          <CardDescription>
            Common questions about using ProcuraIQ
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Contact Support */}
      <Card>
        <CardHeader>
          <CardTitle>Need More Help?</CardTitle>
          <CardDescription>
            Our support team is here to assist you
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            If you couldn't find an answer to your question, please reach out to our support team. 
            We typically respond within 24 hours during business days.
          </p>
          <div className="flex gap-3">
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
            <Button variant="outline">
              <ExternalLink className="mr-2 h-4 w-4" />
              Visit Knowledge Base
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
