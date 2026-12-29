import {
  Accessibility,
  Clock,
  Compass,
  Lock,
  Search,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

export interface HelpQuestion {
  /** Reference shown in the UI, e.g. "HF-01". Lowercased, it is the anchor id. */
  code: string;
  question: string;
  answer: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  questions: HelpQuestion[];
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "using-the-help-center",
    title: "Using the Help Center",
    icon: Compass,
    questions: [
      {
        code: "HF-01",
        question: "What does the Help Center provide?",
        answer:
          "Plain-language public guidance about using Zoiko Access, understanding healthcare navigation and knowing what an authorized next step may involve. It does not provide care or carry out actions for you.",
      },
      {
        code: "HF-02",
        question: "Is Help Center information medical advice?",
        answer:
          "No. It is educational and explains navigation, not care. It is not medical advice or a clinical assessment. For questions about your health, speak with a qualified healthcare professional.",
      },
      {
        code: "HF-03",
        question: "Do I need to sign in to read help?",
        answer:
          "No. You can read approved public help without signing in. Reading it does not create an account or give you access to one.",
      },
      {
        code: "HF-04",
        question: "What happens when I choose an audience or category?",
        answer:
          "Only the help shown on the page changes. Your choice does not confirm who you are, and it does not change your permissions or eligibility.",
      },
    ],
  },
  {
    id: "finding-answers",
    title: "Finding answers",
    icon: Search,
    questions: [
      {
        code: "HF-05",
        question: "How do I find a relevant answer?",
        answer:
          "Choose a category or enter a general topic word, such as “permissions”, in the filter on this page. If nothing matches, try a broader word or reset the filters to see every question.",
      },
      {
        code: "HF-06",
        question: "What is the difference between Help Topics and Help FAQ?",
        answer:
          "Help Topics gives a short summary of a whole subject. Help FAQ gives direct answers to individual questions about using public help.",
      },
      {
        code: "HF-07",
        question: "How do I know whether an answer is reviewed?",
        answer:
          "Look for review information shown with the help content itself. If none is shown, do not assume a review has taken place, and check important details with the responsible organization.",
      },
      {
        code: "HF-08",
        question: "Can help guide me to a next step?",
        answer:
          "Help can explain what a next step may involve and link to published pages. It cannot take that step for you or confirm that a service is available to you.",
      },
    ],
  },
  {
    id: "privacy-and-permissions",
    title: "Privacy and permissions",
    icon: Lock,
    questions: [
      {
        code: "HF-09",
        question: "Is my FAQ filter text saved?",
        answer:
          "No. The filter on this page works in your browser, and the page does not send or save what you type. Even so, use general topic words only and leave out health details, identifiers and passwords.",
      },
      {
        code: "HF-10",
        question: "Do I need to share personal information to read help?",
        answer:
          "No. You can read public help without giving your name, health details or account information. Please do not enter them in the filter.",
      },
      {
        code: "HF-11",
        question: "Does reading help allow me to act for someone else?",
        answer:
          "No. Reading guidance does not give you permission to act for another person or see their information. That needs separate authorization.",
      },
      {
        code: "HF-12",
        question: "Can FAQ show whether a person has a record or account?",
        answer:
          "No. This page contains general information only. It cannot look up, confirm or deny that anyone has a record or an account.",
      },
    ],
  },
  {
    id: "status-and-availability",
    title: "Status and availability",
    icon: Clock,
    questions: [
      {
        code: "HF-13",
        question: "Why can’t I find a feature mentioned elsewhere?",
        answer:
          "Features depend on verified local availability, permissions and the responsible organization. A feature described in general information may not be available in your context.",
      },
      {
        code: "HF-14",
        question: "Does choosing my location make services available?",
        answer:
          "No. Choosing a location does not activate a service or confirm that you are eligible for one. Availability must be verified separately.",
      },
      {
        code: "HF-15",
        question: "Does an answer confirm my appointment or referral?",
        answer:
          "No. Answers here are general and are not connected to your appointments or referrals. Confirm the status with the organization responsible for your care.",
      },
      {
        code: "HF-16",
        question: "Can help tell me whether a clinician has reviewed something?",
        answer:
          "No. Public help cannot see clinical activity. Ask the clinician or organization responsible whether your information has been reviewed.",
      },
    ],
  },
  {
    id: "accessible-help",
    title: "Accessible help",
    icon: Accessibility,
    questions: [
      {
        code: "HF-17",
        question: "Can I read help without using a mouse?",
        answer:
          "Yes. Use Tab to move between the filter, categories and questions, and press Enter or Space to open or close an answer.",
      },
      {
        code: "HF-18",
        question: "What if I cannot use the interactive filter?",
        answer:
          "You do not need it. Every question is listed on this page under its category heading, so you can read through them in order.",
      },
      {
        code: "HF-19",
        question: "Does changing my language change what I can access?",
        answer:
          "No. A language choice affects how information is presented where a translation is available. It does not change your permissions, eligibility or available services.",
      },
      {
        code: "HF-20",
        question: "Where can I find accessible alternatives?",
        answer:
          "The Accessible help page, listed in the site menu, describes accessibility features and other ways to get information.",
      },
    ],
  },
  {
    id: "support-and-safety",
    title: "Support and safety",
    icon: TriangleAlert,
    questions: [
      {
        code: "HF-21",
        question: "How can I contact support from help?",
        answer:
          "Contact support is not available from this page. Return to the Help Center for general guidance.",
      },
      {
        code: "HF-22",
        question: "What if there is an emergency?",
        answer:
          "If someone is in immediate danger, contact local emergency services now. Zoiko Access is not an emergency service, and this page is not monitored.",
      },
      {
        code: "HF-23",
        question: "What if I cannot find the answer I need?",
        answer:
          "Try a broader topic word or reset the filters. You can also browse Help Topics or the general questions about Zoiko Access, both linked at the end of this page.",
      },
      {
        code: "HF-24",
        question: "Does marking an answer helpful resolve my case?",
        answer:
          "No. Feedback on an answer is about the content only. It does not open, update or resolve a case or request.",
      },
    ],
  },
];

export const QUESTION_COUNT = HELP_CATEGORIES.reduce(
  (total, category) => total + category.questions.length,
  0
);

export const questionAnchor = (code: string) => code.toLowerCase();

/** Returns matching categories with only their matching questions. */
export function filterHelpCategories(query: string, categoryId: string | null) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return HELP_CATEGORIES.filter(
    (category) => categoryId === null || category.id === categoryId
  )
    .map((category) => ({
      ...category,
      questions: category.questions.filter((item) => {
        const text =
          `${item.code} ${item.question} ${item.answer} ${category.title}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((category) => category.questions.length > 0);
}
