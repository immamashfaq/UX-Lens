import { AuditReport, PageReport } from "./types";

export const getMockAuditReport = (url: string): AuditReport => {
  // Normalize URL for output display
  let cleanUrl = url.trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    cleanUrl = "https://" + cleanUrl;
  }

  const pages: PageReport[] = [
    {
      name: "Home",
      url: cleanUrl,
      scores: {
        ux: 78,
        accessibility: 66,
        conversion: 72,
        mobile: 81,
      },
      summary: "The website has a clear visual foundation, but several usability and accessibility issues reduce clarity. The primary call-to-action could be stronger, navigation can be simplified, and contrast should be improved for better readability.",
      screenshotUrl: undefined,
      visualCritique: undefined,
      issues: [
        {
          id: "issue-1",
          title: "Weak primary CTA visibility",
          category: "Conversion UX",
          severity: "High",
          explanation: "The primary action button ('Get Started') does not stand out enough against the background. Eye-tracking simulations indicate it receives less than 15% of initial page-load visual attention, leading to conversion drop-offs.",
          recommendation: "Increase the primary CTA button's visual contrast by using a stronger solid color background, increase its size, and ensure it is placed above the fold with ample breathing room.",
        },
        {
          id: "issue-2",
          title: "Low color contrast in secondary text",
          category: "Accessibility",
          severity: "High",
          explanation: "Secondary body text has a contrast ratio of 2.8:1 against the warm white background. This fails WCAG 2.1 AA requirements (which specify a minimum 4.5:1 ratio for regular body text), making it difficult to read for low-vision users.",
          recommendation: "Darken the secondary text color (e.g., transition from light grey to deep ink grey) to achieve a contrast ratio of at least 4.5:1.",
        },
        {
          id: "issue-3",
          title: "Navigation contains too many competing items",
          category: "Information Architecture",
          severity: "Medium",
          explanation: "The main navigation bar contains 9 top-level links, 4 of which are drop-downs. This overwhelms users and increases cognitive load (violating Miller's Law), causing them to miss primary conversion paths.",
          recommendation: "Group related secondary items under submenus and limit top-level main navigation links to 5-6 items max. Visually highlight the primary conversion flow (e.g., as a distinct button).",
        },
        {
          id: "issue-4",
          title: "Hero headline lacks direct value proposition",
          category: "Content UX",
          severity: "Medium",
          explanation: "The hero headline ('Synergizing your workflows for tomorrow') uses abstract corporate jargon. It fails to answer 'What product do you offer?' and 'Why should I care?' within the critical 3-second user attention window.",
          recommendation: "Rewrite the hero headline to use active, user-centric language that clearly describes the core benefit and value proposition (e.g., 'Streamline your team's workflow in minutes, not days').",
        },
        {
          id: "issue-5",
          title: "Mobile spacing feels cramped",
          category: "Mobile UX",
          severity: "Medium",
          explanation: "On screen widths below 640px, the side margins shrink to 8px and several grid elements lack vertical padding. This creates a crowded layout, reducing readability and causing accidental clicks on touch targets.",
          recommendation: "Increase vertical grid spacing and margins to at least 16px on mobile viewports. Ensure touch targets (buttons/links) are at least 48x48px with spacing between them.",
        },
      ],
      recommendations: {
        quickFixes: [
          "Increase CTA contrast",
          "Improve hero headline clarity",
          "Reduce secondary navigation clutter",
          "Add stronger visual focus to the primary action",
        ],
        design: [
          "Create a clearer visual hierarchy in the hero section",
          "Use consistent spacing between sections",
          "Improve card contrast and border visibility",
          "Make key actions easier to identify",
        ],
        accessibility: [
          "Improve color contrast for secondary text",
          "Add descriptive alt text for important images",
          "Ensure all form fields have visible labels",
          "Add keyboard-visible focus states",
        ],
        content: [
          "Rewrite the hero headline around user benefits",
          "Shorten long paragraphs",
          "Use clearer section headings",
          "Make calls-to-action more specific",
        ],
        mobile: [
          "Increase vertical spacing on small screens",
          "Stack dense content into clearer sections",
          "Make buttons easier to tap",
          "Simplify mobile navigation",
        ],
      },
    },
    {
      name: "Pricing",
      url: `${cleanUrl}/pricing`,
      scores: {
        ux: 85,
        accessibility: 88,
        conversion: 65,
        mobile: 79,
      },
      summary: "The pricing page provides detailed plans, but exhibits layout confusion. The checkmark alignment on features list is off-center, and the billing toggle switch has low tap target size on mobile.",
      screenshotUrl: undefined,
      visualCritique: undefined,
      issues: [
        {
          id: "issue-p1",
          title: "Low contrast on pricing card options",
          category: "Visual Hierarchy",
          severity: "Medium",
          explanation: "The contrast between the pricing cards and the main background is minimal, making it hard to scan the tiers.",
          recommendation: "Add distinct borders or a subtle surface coloring to key pricing cards to improve scanability.",
        },
      ],
      recommendations: {
        quickFixes: [
          "Add subtle shadows to highlight the popular tier card",
          "Increase toggle switch touch target size",
        ],
        design: [
          "Create visually separate pricing tiers",
          "Improve grid padding for pricing checklist cards",
        ],
        accessibility: [
          "Ensure screen-reader accessibility for subscription tier toggle",
        ],
        content: [
          "Simplify explanation descriptions under package headers",
        ],
        mobile: [
          "Stack pricing options clearly in a single column on smaller viewports",
        ],
      },
    },
  ];

  return {
    url: cleanUrl,
    createdAt: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    pages,
  };
};
