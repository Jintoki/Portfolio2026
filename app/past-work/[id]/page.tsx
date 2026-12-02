import BackButton from '@/components/BackButton'
import AnimatedSection from '@/components/AnimatedSection'
import TabbedContent from '@/components/TabbedContent'
import AutoPlayVideo from '@/components/AutoPlayVideo'
import WhiteLabelAiMockup from '@/components/WhiteLabelAiMockup'
import { getAssetPath } from '@/utils/assetPath'
import { PUBLISHED_CASE_STUDIES } from '@/utils/caseStudies'

const workData: Record<string, any> = {
  'in-house-ai-products': {
    num: '01',
    title: 'Enterprise AI Workspace & Decision Support',
    subtitle: 'Major Financial Institution — De-Identified Case Study',
    overview:
      'Designing an in-house AI-assisted workflow product within a regulated enterprise environment. To respect confidentiality, all institutional identifiers, proprietary terminology, and domain labels have been removed or abstracted in the mockups below.',
    journey:
      'In high-consequence enterprise environments, introducing generative and assistive AI requires more than a chat interface. Operators work under strict compliance, auditability, and time constraints. My focus on this initiative centers on structuring complex context, surfacing verifiable source attribution, and designing human-in-the-loop checkpoints that fit naturally into existing operational mental models.',
    role: 'Senior Product Designer (UX)',
    duration: '2026 – Present',
    team: 'Cross-functional Product, Engineering & Domain Subject Matter Experts',
    isDeIdentified: true,
    hasTabs: false,
    challenge: {
      title: 'The Challenge',
      content:
        'Internal operators must synthesize dense, fragmented records across multiple legacy systems to make time-sensitive decisions. While AI can dramatically accelerate synthesis and drafting, raw model outputs introduce new risks:\n\n• Verification Friction: Operators cannot blindly trust generated summaries without clear links back to source records.\n• Cognitive Overload: Unstructured text blocks slow down scanning and comparison during high-volume triage.\n• Strict Governance: Any action that mutates system state requires explicit human review and an auditable trail.',
    },
    research: {
      title: 'Systems Discovery & Constraints',
      content:
        'Approaching the problem from a Systems Design Engineering perspective, I mapped the end-to-end operator workflow to separate tasks suited for probabilistic AI assistance from steps requiring deterministic human sign-off:\n\n• Shadowed internal users to understand where context switching and manual copy-pasting created the highest friction\n• Aligned with engineering on model latency, retrieval confidence thresholds, and fallback states\n• Defined clear visual separation between verified system data and AI-synthesized recommendations',
    },
    solution: {
      title: 'Removed-Label Architecture & Interaction Design',
      content:
        'The resulting product experience replaces generic chat threads with a structured, task-specific workspace:\n\n• Scoped Context Rail: Clearly surfaces which records and policy documents are active in the model context.\n• Structured Synthesis Cards: Breaks AI output into scannable, verifiable modules with inline source references.\n• Staged Human-in-the-Loop Gate: Pre-populates recommended field updates in a side-by-side diff view, requiring explicit operator confirmation before commit.',
    },
    results: {
      title: 'Current Status & Next Steps',
      content:
        '• De-identified wireframes and removed-label mockups are structured to demonstrate interaction patterns without exposing sensitive business logic.\n• Ready to incorporate your custom scrubbed Figma screens and workflow diagrams as we continue fleshing out each section.',
      metrics: [
        { value: 'White-Label', label: 'Sanitized UI & Removed Identifiers' },
        { value: 'HITL', label: 'Human-in-the-Loop Verification' },
        { value: 'In-House AI', label: 'Regulated Enterprise Workflow' },
      ],
    },
    images: [],
  },
  'ecommerce-redesign': {
    num: '02',
    title: 'E-Brokerage Platform Redesign',
    subtitle: 'Questrade Pro',
    overview:
      'A new trading platform reimagining what a professional trading experience looks like across customizable desktop and web workspaces.',
    journey:
      "Questrade's next-generation online brokerage platform, designing core interaction systems, data-dense interfaces, and user-driven features for active traders. My work focused on balancing performance constraints, technical feasibility, and evolving user needs—while collaborating closely with product, engineering, and design systems partners.",
    role: 'Product Designer',
    duration: 'Jun 2024 – Feb 2026',
    team: '5 designers, 5 developer teams, 2 product managers',
    hasTabs: true,
    stats: [
      { value: '2', label: 'interaction models shipped' },
      { value: '5', label: 'developer teams partnered with' },
      { value: '3', label: 'workstreams: interaction, interface, design system' },
    ],
    tabs: {
      interaction: {
        challenge: {
          title: 'The Challenge',
          content:
            'Active traders depend on highly customizable workspaces, often spanning multiple widgets, layouts, and devices. Questrade Pro needed a widget management system that allowed deep personalization while maintaining platform performance and reliability.\n\nEarly in development, the existing gridster API introduced a hard technical constraint: supporting more than two widget layers caused severe performance issues. This limited layout flexibility and created fragile edge cases when users moved between devices or monitors with different screen sizes.',
        },
        research: {
          title: 'Research and Discovery',
          content:
            'To ground decisions in real usage, I:\n\n• Reviewed competitor trading platforms and common trader workflows\n• Partnered closely with engineers to understand the limits of the gridster API\n• Live-tested early implementations during beta releases\n\nThrough beta testing, we observed that:\n\n• Traders expect immediate feedback when arranging their workspace\n• Unclear snapping behavior caused hesitation and trial-and-error\n• Predictability mattered more than raw freedom in layout interactions',
        },
        solution: {
          title: 'Solution',
          content:
            "I designed and shipped two successive interaction models:\n\nPhase 1: Constraint-Aware Widget System\nWorking within gridster's limitations, I designed a two-layer widget system that maximized flexibility without triggering performance issues. This allowed the team to ship a stable, customizable layout early and validate trader behavior in real environments.\n\nPhase 2: Multi-Layer Workspace System\nAs beta usage expanded and edge cases surfaced, I escalated the limitations of the initial approach and partnered with design and engineering to define a more scalable solution.\n\nKey improvements included:\n\n• A multi-layer widget architecture\n• Widget snapping on rails for clearer alignment\n• Pre-visualized snapping states while dragging, allowing users to see how widgets would connect before releasing\n• An infinite canvas model that adapts to varying monitor sizes and device transitions\n\nSurfacing the expected snap interaction earlier significantly improved user confidence and reduced friction during workspace setup.",
        },
        results: {
          title: 'Results',
          content:
            '• Improved clarity and predictability of widget interactions during beta testing\n• Reduced friction when creating and adjusting complex workspaces\n• Established interaction analytics (e.g., widget linking, workspace detachment) to support future UX hypotheses and iterative improvements',
        },
        images: [
          { src: '/placeholder-interaction-1.jpg', alt: 'Widget management system interface' },
          { src: '/placeholder-interaction-2.jpg', alt: 'Multi-layer workspace visualization' },
        ],
      },
      interface: {
        challenge: {
          title: 'The Challenge',
          content:
            'Time and sales data is essential for active traders but inherently dense and fast-moving. The challenge was to design a dashboard that allowed users to analyze this data efficiently—without overwhelming them visually or compromising performance.\n\nThis feature was built entirely from the ground up and required tight coordination with backend engineering.',
        },
        research: {
          title: 'Research and Discovery',
          content:
            'I collaborated closely with backend developers to align on:\n\n• Data structures and update frequencies\n• Performance implications of rendering large datasets\n• Trade-offs between real-time fidelity and UI responsiveness\n\nIn parallel, I reviewed existing platform patterns to ensure the new dashboard felt familiar and consistent within Questrade Pro.',
        },
        solution: {
          title: 'Solution',
          content:
            'I designed a modular dashboard UI that leveraged repeating patterns and established interaction conventions. Working alongside the design systems designer, I translated these patterns into high-fidelity components and documented them for reuse.\n\nKey contributions:\n\n• Designed a custom data table optimized for time and sales analysis\n• Defined table behaviors including filtering, sorting, density, and visual hierarchy\n• Partnered with engineering to ensure UI decisions aligned with backend constraints\n• Documented new components and behaviors in the design system to support scalability\n\nThe feature has been shipped publicly in closed beta, with an open beta planned for Q1.',
        },
        results: {
          title: 'Results',
          content:
            '• Delivered a visually clear, performant dashboard for analyzing time and sales data\n• Successfully extended the design system with new, production-ready components\n• Strong internal confidence from cross-functional partners as the platform moves toward open beta',
        },
        images: [],
      },
      'design-organization': {
        challenge: {
          title: 'The Challenge',
          content:
            'As Questrade Pro grew in scope and complexity, our design files and component library began to strain under their own weight. A rapidly expanding component set was housed in a single, monolithic file tied to a large epic, making it increasingly difficult to maintain, update, and scale.\n\nDesigners struggled with:\n\n• Slower performance and load times\n• Difficulty finding and reusing components\n• Risky, manual updates across multiple files and workspaces\n\nWithout intervention, the system was becoming unsustainable and increasingly costly to maintain.',
        },
        research: {
          title: 'Discovery and Alignment',
          content:
            'Recognizing this as a systemic issue, I proactively initiated conversations with:\n\n• Product managers, to understand how epics and features were being structured\n• Developers, to align on how design artifacts mapped to implementation\n• Designers, to identify pain points in day-to-day workflows\n\nThese discussions revealed a shared need for a more modular, scalable approach to organizing design files—one that supported parallel work across teams without fragmenting the design system.',
        },
        solution: {
          title: 'Solution',
          content:
            'I led the restructuring of our design file organization and component strategy by introducing a modular file architecture centered around master components.\n\nKey changes included:\n\n• Separating core components into dedicated master files\n• Linking these master components across multiple feature and workspace files\n• Establishing a clear file hierarchy that mirrored product domains and workflows\n• Defining documentation patterns that made ownership and usage clearer for the team\n\nThis approach allowed designers to work independently while still benefiting from centralized updates—where changes to a master component could propagate consistently across the platform.',
        },
        results: {
          title: 'Results',
          content:
            '• Reduced duplication and manual rework across teams\n• Enabled faster iteration by allowing master updates to apply across multiple files and workspaces\n• Created a more sustainable foundation for a fast-growing component library\n\nThe change was well received by the design team and helped stabilize a system that had become difficult to scale under rapid product growth.',
        },
        images: [
          { src: '/placeholder-design-org-1.jpg', alt: 'Design file organization structure' },
          { src: '/placeholder-design-org-2.jpg', alt: 'Component library architecture' },
        ],
      },
    },
  },
  'best-buy-b2b-growth': {
    num: '03',
    title: 'B2B Seller Analytics & Marketplace Growth',
    subtitle: 'Best Buy Canada — $500M FY24 Growth Value Contribution',
    overview:
      'Driving qualified seller lead generation, B2B analytics adoption, and core e-commerce search & navigation architecture across Best Buy Canada.',
    journey:
      'During my time as Senior Product Designer (UX) at Best Buy Canada (Jun 2022 – Feb 2024), I worked across two critical pillars: partnering with the Market Seller Growth team on a B2B analytics and knowledge base platform, and designing scalable consumer-facing search and navigation components.',
    role: 'Senior Product Designer (UX)',
    duration: 'Jun 2022 – Feb 2024',
    team: 'Market Seller Growth Team & Core E-Commerce Technology Pillars',
    hasTabs: false,
    challenge: {
      title: 'The Challenge',
      content:
        'Marketplace sellers needed clear, actionable analytics and self-serve onboarding knowledge to scale their catalog and performance on Best Buy Canada. Simultaneously, on the consumer storefront, navigating massive product taxonomies required sharper facet definitions, faster mobile search previews, and intuitive navigational tiles.',
    },
    research: {
      title: 'Research, Discovery & Cross-Pillar Alignment',
      content:
        '• Partnered closely with the Market Seller Growth team to identify friction points in seller acquisition, onboarding, and analytics comprehension\n• Conducted usability testing, qualitative research, and data analysis using Dovetail.ai, UserZoom, and A/B testing frameworks\n• Collaborated across two technology pillars to align component standards between B2B seller tools and the flagship consumer storefront',
    },
    solution: {
      title: 'Solution & Component Architecture',
      content:
        '• B2B Analytics & Knowledge Base Platform: Redesigned seller-facing insights and self-serve knowledge workflows to accelerate seller onboarding and qualified lead conversion.\n• Storefront Search & Navigation Systems: Designed and implemented new and existing component solutions across the Best Buy Canada website—including Facet definitions, mobile search preview, and proof-of-concept navigational tiles.',
    },
    results: {
      title: 'Impact & Outcomes',
      content:
        '• Contributed to $500 million in growth value for FY24 by increasing qualified user lead generation and expanding the active seller user base.\n• Drove sustained adoption of the B2B analytics and knowledge base platform.\n• Delivered production component solutions across mobile search preview and facet navigation.',
      metrics: [
        { value: '$500M', label: 'FY24 Growth Value Contribution' },
        { value: '2 Pillars', label: 'B2B Marketplace & Consumer Storefront' },
        { value: 'UXD/UXR', label: 'End-to-End Research & Component Systems' },
      ],
    },
    images: [],
  },
}

export async function generateStaticParams() {
  return PUBLISHED_CASE_STUDIES.map((id) => ({ id }))
}

export default function WorkDetail({
  params,
}: {
  params: { id: string }
}) {
  const { id } = params
  const work = workData[id]

  if (!work) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-canvas text-white">
        <p className="text-sm text-gray-400">Case study not found</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-canvas text-[#ECECEC] pt-28 px-6 sm:px-10 pb-24 max-w-5xl mx-auto">
      <BackButton />

      {/* Clean Editorial Header */}
      <AnimatedSection className="mb-14 border-b border-white/10 pb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
          {work.subtitle}
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 text-white leading-[1.05]">
          {work.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed max-w-3xl">
          {work.overview}
        </p>

        {id === 'ecommerce-redesign' && (
          <div className="mt-10 rounded-2xl overflow-hidden border border-white/10 bg-black">
            <AutoPlayVideo src={getAssetPath('/qpro-hero-1920.webm')} width="100%" />
          </div>
        )}
      </AnimatedSection>

      {/* Clean Metadata Row */}
      <AnimatedSection
        delay={0.1}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 mb-14 border-b border-white/10 text-xs"
      >
        <div>
          <h3 className="uppercase tracking-wider text-gray-500 mb-1.5">
            Role
          </h3>
          <p className="text-white text-sm">{work.role}</p>
        </div>
        <div>
          <h3 className="uppercase tracking-wider text-gray-500 mb-1.5">
            Timeline
          </h3>
          <p className="text-white text-sm">{work.duration}</p>
        </div>
        <div>
          <h3 className="uppercase tracking-wider text-gray-500 mb-1.5">
            Scope
          </h3>
          <p className="text-white text-sm">{work.team}</p>
        </div>
      </AnimatedSection>

      {/* Key numbers (only for case studies that define them) */}
      {work.stats && (
        <AnimatedSection delay={0.12} className="grid grid-cols-3 gap-3 sm:gap-4 mb-16 -mt-6">
          {work.stats.map((stat: any, idx: number) => (
            <div key={idx} className="card-glass p-4 sm:p-6">
              <div className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">{stat.value}</div>
              <div className="mt-1 text-[11px] sm:text-sm leading-snug text-gray-400">{stat.label}</div>
            </div>
          ))}
        </AnimatedSection>
      )}

      {/* De-Identified Interactive Mockup for the Enterprise AI Case Study */}
      {work.isDeIdentified && (
        <AnimatedSection delay={0.12} className="mb-16 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Removed-Label Interactive Schematic
            </h2>
            <span className="text-[11px] text-gray-500">
              Sanitized Representation
            </span>
          </div>
          <WhiteLabelAiMockup />
        </AnimatedSection>
      )}

      {/* Overall Context */}
      {work.journey && (
        <AnimatedSection delay={0.15} className="mb-16">
          <h2 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4">
            Context
          </h2>
          <p className="text-base sm:text-lg text-gray-200 font-light leading-relaxed whitespace-pre-line">
            {work.journey}
          </p>
        </AnimatedSection>
      )}

      {/* Tabbed Content for Questrade Pro or Clean Editorial Narrative */}
      {work.hasTabs && work.tabs ? (
        <div className="mb-16">
          <TabbedContent tabs={work.tabs} />
        </div>
      ) : (
        <div className="space-y-14">
          {work.results?.metrics && work.results.metrics.length > 0 && (
            <AnimatedSection delay={0.18} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {work.results.metrics.map((metric: any, idx: number) => (
                <div
                  key={idx}
                  className="p-6 border border-white/10 bg-white/[0.01] space-y-1.5"
                >
                  <div className="text-2xl sm:text-3xl font-semibold text-white">
                    {metric.value}
                  </div>
                  <div className="text-xs text-gray-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </AnimatedSection>
          )}

          <AnimatedSection delay={0.2} className="border-t border-white/10 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              {work.challenge.title}
            </h2>
            <p className="text-base text-gray-300 font-light leading-relaxed whitespace-pre-line">
              {work.challenge.content}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className="border-t border-white/10 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              {work.research.title}
            </h2>
            <p className="text-base text-gray-300 font-light leading-relaxed whitespace-pre-line">
              {work.research.content}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="border-t border-white/10 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              {work.solution.title}
            </h2>
            <p className="text-base text-gray-300 font-light leading-relaxed whitespace-pre-line">
              {work.solution.content}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.5} className="border-t border-white/10 pt-10">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              {work.results.title}
            </h2>
            <p className="text-base text-gray-300 font-light leading-relaxed whitespace-pre-line">
              {work.results.content}
            </p>
          </AnimatedSection>
        </div>
      )}
    </main>
  )
}
