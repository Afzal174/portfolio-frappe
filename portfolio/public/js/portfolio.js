/* ==========================================================================
   Mohamed Afzal — Signal & Stone Interactive Portfolio Engine
   Zero-dependency, accessible, high-craft ES6 module for Frappe /portfolio
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'afzal_portfolio_inquiries_v2';

  const PROFILE = {
    name: 'Mohamed Afzal',
    domain: 'afzalweb.online',
    email: 'mohamedafzal1744@gmail.com',
    formEndpoint: 'https://formsubmit.co/ajax/mohamedafzal1744@gmail.com',
    resumeUrl: '/assets/portfolio/resume/Mohamed_Afzal_Resume.pdf',
    githubUrl: 'https://github.com/Afzal174',
    linkedinUrl: 'https://linkedin.com/in/mohamed-afzal-7ba942314',
    location: 'Chennai, India',
  };

  const CASE_STUDIES = [
    {
      id: 'civic-cleanliness-tracker',
      index: '01',
      title: 'Civic Cleanliness Reporting & Tracking System',
      shortTitle: 'Civic Cleanliness Tracker',
      category: 'Full-Stack',
      year: '2025',
      context: 'Infosys Springboard Internship',
      role: 'Full Stack Developer Intern',
      summary:
        'A citizen-facing web platform enabling street-level cleanliness issues to be filed, verified, and tracked through transparent four-stage status workflows.',
      image: '/assets/portfolio/images/case-civic.jpg',
      imageAlt:
        'Evening architectural boulevard with brushed steel civic waste station and ambient LED lighting.',
      stack: ['React.js', 'Node.js', 'REST APIs', 'JavaScript', 'SQL', 'Responsive CSS'],
      liveUrl: 'https://clean-street1.vercel.app/',
      githubUrl: 'https://github.com/Afzal174/Clean-Street1',
      metrics: [
        { value: '4 Stages', label: 'Explicit report lifecycle' },
        { value: 'REST API', label: 'Predictable data contracts' },
        { value: 'Mobile-first', label: 'Fast on-street submissions' },
      ],
      problem:
        'Street-level sanitation complaints reported through informal channels frequently lacked ticket IDs, ownership, and status visibility. Residents had no dependable record of whether an issue had been addressed.',
      approach:
        'Built during the Infosys Springboard internship by pairing modular React.js intake views with structured REST API endpoints that enforce valid forward-only state transitions from report intake to resolution.',
      architecture: [
        {
          step: '01',
          label: 'Citizen Intake',
          detail: 'Validated React.js form captures issue category, street description, and reference metadata.',
          artifact: 'POST /api/reports',
        },
        {
          step: '02',
          label: 'API Validation',
          detail: 'Node.js endpoint normalizes payload, assigns tracking ID, and stores initial timestamp.',
          artifact: 'SQL · status = SUBMITTED',
        },
        {
          step: '03',
          label: 'Workflow Routing',
          detail: 'Enforces legal forward transitions: Submitted → Verified → In Progress → Resolved.',
          artifact: 'PATCH /api/reports/:id/status',
        },
        {
          step: '04',
          label: 'Live Status Board',
          detail: 'Responsive status views keep citizens and reviewers aligned without manual follow-up.',
          artifact: 'GET /api/reports?status=',
        },
      ],
      specTitle: 'REST API Endpoint Contract',
      specKind: 'table',
      specRows: [
        {
          label: 'POST',
          target: '/api/reports',
          detail: 'Validates intake payload and creates a report in Submitted state.',
        },
        {
          label: 'GET',
          target: '/api/reports?status=',
          detail: 'Returns report queue filtered by workflow status or category.',
        },
        {
          label: 'GET',
          target: '/api/reports/:id',
          detail: 'Loads a single issue timeline, current stage, and update notes.',
        },
        {
          label: 'PATCH',
          target: '/api/reports/:id/status',
          detail: 'Checks legal transition rules and records updated timestamp.',
        },
      ],
      decisions: [
        'Enforced deterministic forward-only transitions so reports cannot jump to closure before verification.',
        'Split intake form, filter controls, and timeline views into reusable React.js components.',
        'Kept forms lightweight with clear plain-language inline validation for mobile users.',
      ],
      outcome:
        'Delivered a working end-to-end civic tracking system during the Infosys Springboard internship, strengthening practical skills in React architecture, REST contracts, and state workflows.',
      inquiryTopic: 'Full-Time Role',
    },
    {
      id: 'mental-health-chatbot',
      index: '02',
      title: 'Mental Health Support Chatbot',
      shortTitle: 'Mental Health Chatbot',
      category: 'AI & NLP',
      year: '2024–2025',
      context: 'Applied AI & NLP Project',
      role: 'AI/ML & Backend Developer',
      summary:
        'An empathetic conversational wellness assistant combining Python NLP sentiment classification, LLaMA inference via the Groq API, and automated alert escalation.',
      image: '/assets/portfolio/images/case-nlp.jpg',
      imageAlt: 'Smoked optical glass cylinder beside a matte black sphere on carved slate.',
      stack: ['Python', 'NLP', 'LLaMA (Groq API)', 'Sentiment Analysis', 'Flask', 'Email/SMS Alerts'],
      liveUrl: 'https://senti-bot-ai-powered-sentiment-analysis.onrender.com',
      githubUrl: 'https://github.com/Afzal174/Senti-Bot-AI-Powered-Sentiment-Analysis-Chatbot',
      metrics: [
        { value: 'Groq LLaMA', label: 'Fast conversational inference' },
        { value: 'NLP Gate', label: 'Sentiment + emotion pre-check' },
        { value: 'Escalation', label: 'Email & SMS safety alerts' },
      ],
      problem:
        'Rule-based wellness bots feel rigid and miss emotional nuance, while raw LLM wrappers lack deterministic safety routing when a user expresses heightened distress.',
      approach:
        'Decoupled analysis from generation in Python: every incoming message passes through sentiment and emotion classification first, triggering automated alerts if thresholds fire before invoking Groq-hosted LLaMA.',
      architecture: [
        {
          step: '01',
          label: 'Input Prep',
          detail: 'Normalizes dialogue text while preserving recent multi-turn conversation context.',
          artifact: 'sanitize_turn(message)',
        },
        {
          step: '02',
          label: 'NLP Analysis',
          detail: 'Scores sentiment polarity and emotional cues independently of text generation.',
          artifact: 'classify_emotion() -> signal',
        },
        {
          step: '03',
          label: 'Safety Check',
          detail: 'Triggers email and SMS escalation when deterministic distress thresholds match.',
          artifact: 'dispatch_safety_alert()',
        },
        {
          step: '04',
          label: 'LLaMA Reply',
          detail: 'Generates calm, supportive responses via Groq API with clear non-clinical boundaries.',
          artifact: 'llama_groq_response()',
        },
      ],
      specTitle: 'Pipeline Control Flow',
      specKind: 'code',
      codeSnippet: {
        filename: 'pipeline/respond.py',
        lang: 'py',
        content: `def handle_user_turn(message: str, history: list[dict]) -> dict:
    # Step 1: Deterministic sentiment & risk analysis
    analysis = analyze_sentiment_and_emotion(message)

    if analysis.risk_level == "HIGH":
        dispatch_safety_alert(channel=("email", "sms"), signal=analysis)

    # Step 2: Generate calm, grounded reply via Groq LLaMA
    reply = generate_llama_response(
        prompt=build_support_prompt(message, history, analysis),
        provider="groq",
    )
    return {
        "reply": reply,
        "sentiment": analysis.label,
        "escalated": analysis.risk_level == "HIGH",
    }`,
      },
      decisions: [
        'Selected Groq-hosted LLaMA inference to keep multi-turn responses fluid and conversational.',
        'Kept risk classification outside the LLM so safety escalation rules remain auditable.',
        'Clearly framed non-clinical support boundaries throughout the dialogue flow.',
      ],
      outcome:
        'Created a cohesive AI wellness prototype pairing low-latency LLM dialogue with structured NLP classification and automated notifications.',
      inquiryTopic: 'Project Build',
    },
    {
      id: 'disease-prediction-system',
      index: '03',
      title: 'Multi-Condition Disease Prediction System',
      shortTitle: 'Disease Prediction System',
      category: 'Machine Learning',
      year: '2024',
      context: 'Predictive Healthcare ML',
      role: 'ML Developer & UI Builder',
      summary:
        'Interactive Streamlit screening dashboard using Random Forest classifiers for diabetes and heart disease prediction with reproducible feature preprocessing.',
      image: '/assets/portfolio/images/case-ml.jpg',
      imageAlt:
        'Borosilicate glass laboratory slides and brushed steel calibration blocks arranged symmetrically on dark slate.',
      stack: ['Python', 'Random Forest', 'Scikit-learn', 'Streamlit', 'Data Analysis', 'Google Colab'],
      liveUrl: 'https://disease-prediction-afzal3anjnqo6if5e5fjonyz4vw.streamlit.app/',
      githubUrl: 'https://github.com/Afzal174/Disease-Prediction',
      metrics: [
        { value: '2 Models', label: 'Diabetes & heart disease flows' },
        { value: 'Random Forest', label: 'Interpretable tabular ensemble' },
        { value: 'Streamlit', label: 'Real-time interactive dashboard' },
      ],
      problem:
        'Standalone machine learning notebooks are difficult for non-technical reviewers to test. Screening prototypes need aligned preprocessing pipelines and clear condition-specific forms.',
      approach:
        'Built reproducible cleaning, feature engineering, and Random Forest training flows in Google Colab, then served both classifiers inside a multi-view Streamlit application.',
      architecture: [
        {
          step: '01',
          label: 'Data Cleaning',
          detail: 'Resolves missing values, validates physiological ranges, and isolates splits.',
          artifact: 'train_test_split()',
        },
        {
          step: '02',
          label: 'Feature Prep',
          detail: 'Enforces identical feature ordering and typing between training and live forms.',
          artifact: 'feature_schema.json',
        },
        {
          step: '03',
          label: 'Model Training',
          detail: 'Fits dedicated Random Forest ensembles for diabetes and heart disease datasets.',
          artifact: 'RandomForestClassifier()',
        },
        {
          step: '04',
          label: 'Streamlit UI',
          detail: 'Renders immediate interactive screening output with clear contextual disclaimers.',
          artifact: 'app.py · multi-view',
        },
      ],
      specTitle: 'Pipeline Stage Summary',
      specKind: 'table',
      specRows: [
        {
          label: 'Input',
          target: 'Tabular Clinical Datasets',
          detail: 'Physiological indicators for diabetes and heart disease prediction workflows.',
        },
        {
          label: 'Prep',
          target: 'Cleaning & Feature Alignment',
          detail: 'Imputation, outlier checks, and strict separation of training and test data.',
        },
        {
          label: 'Model',
          target: 'Random Forest Classifier',
          detail: 'Tree ensemble selected for tabular robustness and interpretable behavior.',
        },
        {
          label: 'UI',
          target: 'Streamlit Multi-View App',
          detail: 'Dedicated validated input forms per condition with instant screening output.',
        },
      ],
      decisions: [
        'Chose Random Forest ensembles for dependable performance on compact tabular datasets.',
        'Isolated each condition into its own focused view to eliminate cross-feature confusion.',
        'Presented predictions clearly as educational screening aids rather than medical advice.',
      ],
      outcome:
        'Converted standalone Python notebooks into a clean, deployable interactive ML app demonstrating disciplined data preprocessing and UX clarity.',
      inquiryTopic: 'Technical Consulting',
    },
    {
      id: 'hotel-reservation-system',
      index: '04',
      title: 'Hotel Reservation System',
      shortTitle: 'Hotel Reservation System',
      category: 'Full-Stack',
      year: '2025',
      context: 'Frontend & Booking UI',
      role: 'Frontend Developer',
      summary:
        'A responsive hotel booking web application built with clean HTML, CSS, and interactive JavaScript components — engineered for smooth room discovery and seamless cross-device navigation.',
      image: '/assets/portfolio/images/case-hotel.jpg',
      imageAlt:
        'Minimalist architectural dark concrete boutique hotel lobby with travertine reception desk and subtle vermilion accent strip.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Netlify'],
      liveUrl: 'https://acjhotel.netlify.app/',
      githubUrl: 'https://github.com/Afzal174/Hotel-Reservation-Management-System',
      metrics: [
        { value: 'Responsive', label: 'Mobile-to-desktop layouts' },
        { value: 'Interactive', label: 'Smooth booking UI components' },
        { value: 'Deployed', label: 'Live on Netlify' },
      ],
      problem:
        'Travelers browsing hotel stays on mobile and desktop often abandon cluttered booking interfaces with slow layout shifts, hidden room details, or confusing reservation forms.',
      approach:
        'Designed a calm, structured booking experience using semantic HTML5, responsive CSS layouts, and interactive JavaScript components so guests can explore rooms and submit inquiries effortlessly across screen sizes.',
      architecture: [
        {
          step: '01',
          label: 'Landing & Discovery',
          detail: 'Clear hospitality hero showcasing rooms, amenities, and immediate booking navigation.',
          artifact: 'index.html · layout',
        },
        {
          step: '02',
          label: 'Room Catalogue',
          detail: 'Responsive grid cards presenting room types, pricing highlights, and visual previews.',
          artifact: 'CSS Grid / Flexbox',
        },
        {
          step: '03',
          label: 'Interactive Controls',
          detail: 'Vanilla JavaScript powers smooth navigation menus, room selection, and UI feedback.',
          artifact: 'script.js · DOM state',
        },
        {
          step: '04',
          label: 'Static Deployment',
          detail: 'Shipped as a lightweight, fast-loading static site hosted on Netlify.',
          artifact: 'acjhotel.netlify.app',
        },
      ],
      specTitle: 'Frontend Layer Breakdown',
      specKind: 'table',
      specRows: [
        {
          label: 'Markup',
          target: 'Semantic HTML5',
          detail: 'Accessible page structure for hero, room showcase, amenities, and booking sections.',
        },
        {
          label: 'Style',
          target: 'Responsive CSS3',
          detail: 'Fluid breakpoints and clean spacing tuned for mobile, tablet, and widescreen displays.',
        },
        {
          label: 'Logic',
          target: 'Interactive JavaScript',
          detail: 'Client-side interactions for booking controls, navigation toggles, and user feedback.',
        },
        {
          label: 'Host',
          target: 'Netlify Edge CDN',
          detail: 'Zero-cold-start live deployment reachable at acjhotel.netlify.app.',
        },
      ],
      decisions: [
        'Prioritized clean visual hierarchy and whitespace so room options scan effortlessly.',
        'Kept zero heavy framework dependencies for instant load performance on mobile connections.',
        'Tested responsive breakpoints to ensure forms and navigation remain thumb-friendly.',
      ],
      outcome:
        'Delivered a polished, live-deployed hotel booking frontend demonstrating practical responsive layout design and crisp user interaction flows.',
      inquiryTopic: 'Project Build',
    },
    {
      id: 'signal-stone-system',
      index: '05',
      title: 'Signal & Stone Portfolio Architecture',
      shortTitle: 'Portfolio Design System',
      category: 'Full-Stack',
      year: '2026',
      context: 'Creative Engineering & Frappe Web',
      role: 'Design Engineer',
      summary:
        'Zero-build architectural monograph deployed natively inside Frappe — pairing warm archival bone with obsidian surfaces, vermilion signals, a command palette, and slide-over case studies.',
      image: '/assets/portfolio/images/case-system.jpg',
      imageAlt:
        'Overhead view of a modular concrete, brushed steel, and signal-red architectural grid.',
      stack: ['Frappe Framework', 'HTML5', 'CSS Design Tokens', 'Vanilla ES6', 'WCAG AA'],
      liveUrl: 'https://thriving-entremet-d1d703.netlify.app/',
      githubUrl: 'https://github.com/Afzal174/portfolio-frappe',
      metrics: [
        { value: 'Zero Build', label: 'Instant Frappe /portfolio delivery' },
        { value: '⌘K Index', label: 'Keyboard-first command palette' },
        { value: '3 Views', label: 'Gallery, Index & Deck modes' },
      ],
      problem:
        'Standard developer portfolio templates often blur together with generic rounded cards and heavy JS bundles that slow down deployment inside Frappe web apps.',
      approach:
        'Engineered a custom design-token architecture in pure CSS and modular ES6 JavaScript served directly from Frappe www/ and public/ assets — featuring a floating command dock, interactive System Bench, and print-ready résumé mode.',
      architecture: [
        {
          step: '01',
          label: 'Frappe Route',
          detail: 'Served via portfolio/www/portfolio.html with no_cache context for fast updates.',
          artifact: 'GET /portfolio',
        },
        {
          step: '02',
          label: 'Token System',
          detail: 'Warm bone, obsidian ink, and signal vermilion tokens power light/dark rhythm.',
          artifact: 'portfolio.css',
        },
        {
          step: '03',
          label: 'Interactive Engine',
          detail: 'Drives slide-over monograph drawer, hover ledger preview, and ⌘K palette.',
          artifact: 'portfolio.js',
        },
        {
          step: '04',
          label: 'Hiring Studio',
          detail: 'Validated inquiry flow persists local receipts and builds mailto briefs.',
          artifact: 'localStorage + mailto:',
        },
      ],
      specTitle: 'Application File Structure',
      specKind: 'table',
      specRows: [
        {
          label: 'Page',
          target: 'portfolio/www/portfolio.html',
          detail: 'Semantic standalone HTML5 document with accessible ARIA dialogs and landmarks.',
        },
        {
          label: 'Route',
          target: 'portfolio/www/portfolio.py',
          detail: 'Disables stale caching and supplies page metadata to Frappe renderer.',
        },
        {
          label: 'Style',
          target: 'portfolio/public/css/portfolio.css',
          detail: 'Responsive Swiss-obsidian design system with print résumé stylesheet.',
        },
        {
          label: 'Logic',
          target: 'portfolio/public/js/portfolio.js',
          detail: 'Zero-dependency ES6 engine for views, stepper, syntax bench, and ⌘K search.',
        },
      ],
      decisions: [
        'Eliminated external JS framework bloat so the Frappe app stays fast and self-contained.',
        'Replaced traditional top navbars with a coordinate bar, floating bottom dock, and ⌘K jump.',
        'Aligned photographic plates directly with the obsidian and signal-vermilion color palette.',
      ],
      outcome:
        'Delivered a distinctive, tactile, zero-build Frappe portfolio that pairs gallery-level art direction with everyday engineering usability.',
      inquiryTopic: 'Full-Time Role',
    },
  ];

  const CRAFT_STAGES = [
    {
      id: 'architect',
      index: '01',
      label: 'Structure',
      title: 'Structure & Data First',
      subtitle: 'Map workflows, schemas, and API contracts before writing UI.',
      description:
        'Clear systems start with honest data modeling. Defining explicit state transitions and request/response shapes early prevents brittle edge cases later.',
      deliverables: ['Explicit state flows', 'Typed API contracts', 'Normalized SQL schemas'],
      filename: 'contracts/report.schema.ts',
      lang: 'ts',
      snippet: `export type ReportStatus =
  | 'SUBMITTED'
  | 'VERIFIED'
  | 'IN_PROGRESS'
  | 'RESOLVED';

export interface CivicReport {
  id: string;
  category: 'Waste' | 'Drainage' | 'Streetlight';
  location: string;
  status: ReportStatus;
  updatedAt: string;
}`,
    },
    {
      id: 'compose',
      index: '02',
      label: 'Compose',
      title: 'Compose Clean Interfaces',
      subtitle: 'Small reusable components with predictable inline validation.',
      description:
        'Every view is crafted around clarity and responsiveness — accessible keyboard navigation, plain-language inline errors, and fast layout settling across devices.',
      deliverables: ['Modular UI views', 'Inline validation states', 'Responsive grids'],
      filename: 'pipeline/respond.py',
      lang: 'py',
      snippet: `def handle_user_turn(message: str, history: list[dict]) -> dict:
    # Classify tone & safety signals before generation
    signal = analyze_sentiment_and_emotion(message)

    if signal.risk_level == "HIGH":
        dispatch_safety_alert(channel=("email", "sms"))

    reply = generate_llama_response(message, history, signal)
    return {"reply": reply, "sentiment": signal.label}`,
    },
    {
      id: 'verify',
      index: '03',
      label: 'Verify',
      title: 'Verify & Document',
      subtitle: 'Test real edge cases and leave teammates a clean trail.',
      description:
        'From input boundary checks and reproducible ML notebooks to concise setup notes, delivery means another engineer can run and extend the project right away.',
      deliverables: ['Validated edge cases', 'Reproducible pipelines', 'Readable documentation'],
      filename: 'workflow/checklist.md',
      lang: 'md',
      snippet: `# Release Readiness Checklist
- [x] Input validation verified across empty & invalid states
- [x] Responsive checks at desktop, tablet, and mobile widths
- [x] Keyboard support: Escape, ArrowLeft/Right, Cmd+K
- [x] Clean print stylesheet for recruiter PDF summaries
- [x] Documented API contracts & local setup guide`,
    },
  ];

  const EXPERIENCE = [
    {
      period: 'Sept – Nov 2025',
      role: 'Full Stack Developer Intern',
      organization: 'Infosys Springboard',
      location: 'Remote / India',
      summary:
        'Developed a civic cleanliness reporting and tracking system enabling citizens to report street-level issues and monitor resolution progress in real time.',
      highlights: [
        'Engineered responsive, modular React.js components for intake forms and cross-device accessibility.',
        'Structured explicit four-stage issue workflows backed by clean RESTful API contracts and backend logic.',
        'Followed clean coding practices to maintain a scalable, documented application architecture.',
      ],
    },
    {
      period: '2022 – 2026',
      role: 'B.E. in Computer Science and Engineering',
      organization: 'Sathyabama Institute of Science and Technology',
      location: 'Chennai, India',
      summary:
        'Strong academic foundation across algorithms, relational databases, web development, cybersecurity fundamentals, machine learning, and natural language processing.',
      highlights: [
        'Shipped live-deployed projects spanning React.js, Flask/Python APIs, Streamlit ML apps, and cloud platforms.',
        'Maintained collaborative version control workflows with Git, GitHub, and Postman API testing.',
      ],
    },
    {
      period: '2020 – 2022',
      role: 'Higher Secondary Education',
      organization: 'Kalaimagal Matric Higher Secondary School',
      location: 'Chidambaram, India',
      summary:
        'Higher secondary education centered on mathematics, computer fundamentals, and analytical problem solving.',
      highlights: [],
    },
  ];

  const CERTIFICATIONS = [
    { issuer: 'Oracle', title: 'Cloud Infrastructure 2025 Certified Foundations Associate' },
    { issuer: 'Cisco · AICTE', title: 'Virtual Internship Program — Cybersecurity' },
    { issuer: 'Imarticus Learning', title: 'Machine Learning Training' },
    { issuer: 'Creado Systemz', title: 'Full Stack Development' },
    { issuer: 'Infosys', title: 'Springboard — Full Stack Development Internship' },
  ];

  const SKILL_GROUPS = [
    {
      index: '01',
      id: 'frontend',
      label: 'Frontend Engineering',
      roleLens: ['All', 'Frontend'],
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & Semantics', 'CSS3 / Tokens', 'Responsive UI'],
      note: 'Modular component design & accessibility',
    },
    {
      index: '02',
      id: 'backend',
      label: 'Backend & Systems',
      roleLens: ['All', 'Backend'],
      skills: ['Node.js', 'Flask', 'Frappe Framework', 'REST APIs', 'SQL Databases'],
      note: 'Predictable contracts & workflow state',
    },
    {
      index: '03',
      id: 'ai',
      label: 'Applied AI & Data',
      roleLens: ['All', 'AI & ML'],
      skills: ['Python', 'Machine Learning', 'NLP Sentiment', 'LLaMA / Groq API', 'Streamlit'],
      note: 'End-to-end preprocessing & model UIs',
    },
    {
      index: '04',
      id: 'tools',
      label: 'Workflow & Tooling',
      roleLens: ['All', 'Frontend', 'Backend', 'AI & ML'],
      skills: ['Git & GitHub', 'VS Code', 'Google Colab', 'API Testing', 'Technical Docs'],
      note: 'Version control & iterative delivery',
    },
  ];

  const FILTER_OPTIONS = ['All', 'Full-Stack', 'AI & NLP', 'Machine Learning'];
  const ROLE_LENSES = ['All', 'Frontend', 'Backend', 'AI & ML'];
  const INQUIRY_TYPES = [
    'Full-Time Role',
    'Project Build',
    'Internship / Collab',
    'Technical Consulting',
  ];
  const TIMELINE_OPTIONS = [
    'Immediate (within 2 weeks)',
    '1 month',
    '1–3 months',
    'Flexible / Exploratory',
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    heroIdx: 0,
    activeFilter: 'All',
    viewMode: 'gallery',
    previewStudyId: CASE_STUDIES[0].id,
    benchStageId: CRAFT_STAGES[0].id,
    roleLens: 'All',
    selectedStudyId: null,
    drawerStageIdx: 0,
    inquiryType: 'Full-Time Role',
    referenceCaseStudy: null,
    latestReceipt: null,
    savedInquiries: loadSavedInquiries(),
    showReceipts: false,
    formValues: { name: '', email: '', organization: '', timeline: TIMELINE_OPTIONS[0], message: '' },
    formErrors: {},
    isSending: false,
    cmdOpen: false,
    cmdQuery: '',
    cmdSelectedIdx: 0,
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadSavedInquiries() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistInquiries(list) {
    state.savedInquiries = list;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota issues
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2200);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
        return true;
      } catch {
        showToast('Copy unavailable in this browser');
        return false;
      } finally {
        ta.remove();
      }
    }
  }

  function highlightLine(rawLine, lang) {
    const esc = escapeHtml(rawLine);
    if (lang === 'md') {
      if (esc.trim().startsWith('#')) return `<span class="syn-kw">${esc}</span>`;
      if (esc.includes('[x]')) {
        return esc.replace('[x]', '<span class="syn-kw">[x]</span>');
      }
      return esc;
    }

    const tokenRe =
      /(#.*$|\/\/.*$|&quot;[^&]*&quot;|&#39;[^&]*&#39;|\b(?:export|type|interface|def|if|return|from|import|const|let|as|in|not|and|or)\b|\b(?:str|dict|list|string|ReportStatus|CivicReport|HIGH)\b)/g;

    return esc.replace(tokenRe, (tok) => {
      if (tok.startsWith('#') || tok.startsWith('//')) {
        return `<span class="syn-cmt">${tok}</span>`;
      }
      if (tok.startsWith('&quot;') || tok.startsWith('&#39;')) {
        return `<span class="syn-str">${tok}</span>`;
      }
      if (
        /^(export|type|interface|def|if|return|from|import|const|let|as|in|not|and|or)$/.test(tok)
      ) {
        return `<span class="syn-kw">${tok}</span>`;
      }
      return `<span class="syn-type">${tok}</span>`;
    });
  }

  function renderCodeLines(code, lang) {
    return code
      .split('\n')
      .map(
        (line, idx) =>
          `<div class="code-line"><span class="code-ln tabular">${idx + 1}</span><span>${
            highlightLine(line, lang) || ' '
          }</span></div>`
      )
      .join('');
  }

  function filteredStudies() {
    if (state.activeFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((s) => s.category === state.activeFilter);
  }

  function arrowSvg(size = 14) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     Topbar Clock & Adaptive Contrast + Scroll Progress + Active Dock
     ------------------------------------------------------------------------ */
  function updateClock() {
    const el = document.getElementById('ist-clock');
    if (!el) return;
    try {
      const now = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      el.textContent = `MAA ${now} IST`;
    } catch {
      el.textContent = 'MAA · IST';
    }
  }

  function initScrollMechanics() {
    const topbar = document.getElementById('topbar');
    const progressBar = document.getElementById('scroll-progress');
    const sculpture = document.getElementById('hero-sculpture');
    const themedSections = Array.from(document.querySelectorAll('[data-theme]'));
    const dockLinks = Array.from(document.querySelectorAll('#floating-dock [data-section]'));

    function onScroll() {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
      }

      if (sculpture && y < window.innerHeight * 1.1) {
        sculpture.style.transform = `translate3d(0, calc(-50% + ${y * 0.14}px), 0)`;
      }

      // Adaptive topbar contrast based on section directly beneath it
      const probeY = 44;
      let currentTheme = 'dark';
      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          currentTheme = sec.getAttribute('data-theme') || 'dark';
          break;
        }
      }
      if (topbar) {
        topbar.classList.remove('is-scrolled-dark', 'is-scrolled-light');
        if (y > 24) {
          topbar.classList.add(currentTheme === 'light' ? 'is-scrolled-light' : 'is-scrolled-dark');
        }
      }

      // Active floating dock highlight
      let activeId = 'work';
      const viewportMid = window.innerHeight * 0.42;
      for (const id of ['work', 'lab', 'profile', 'inquire']) {
        const sec = document.getElementById(id);
        if (!sec) continue;
        const rect = sec.getBoundingClientRect();
        if (rect.top <= viewportMid) activeId = id;
      }
      dockLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initRevealObserver() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
  }

  /* ------------------------------------------------------------------------
     Hero Featured Plate Switcher
     ------------------------------------------------------------------------ */
  function renderHeroPlate() {
    const featured = CASE_STUDIES.slice(0, 3);
    const tabsEl = document.getElementById('hero-tabs');
    const bodyEl = document.getElementById('hero-plate-body');
    const openBtn = document.getElementById('hero-open-spec');
    if (!tabsEl || !bodyEl) return;

    const current = featured[state.heroIdx] || featured[0];
    tabsEl.innerHTML = featured
      .map(
        (item, idx) =>
          `<button type="button" role="tab" aria-selected="${idx === state.heroIdx}" class="hero-tab ${
            idx === state.heroIdx ? 'is-active' : ''
          }" data-hero-idx="${idx}">${item.index}</button>`
      )
      .join('');

    bodyEl.innerHTML = `
      <div class="hero-plate__meta">
        <span>${escapeHtml(current.category)}</span>
        <span class="tabular" style="color: var(--paper-muted);">${escapeHtml(current.year)}</span>
      </div>
      <h2 class="hero-plate__title">${escapeHtml(current.shortTitle)}</h2>
      <p class="hero-plate__desc">${escapeHtml(current.summary)}</p>
      <div class="hero-plate__stack" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
        <span>${escapeHtml(current.stack.slice(0, 3).join(' · '))}</span>
        ${
          current.liveUrl
            ? `<a href="${current.liveUrl}" target="_blank" rel="noopener noreferrer" class="live-demo-link live-demo-link--dark">Live Demo ↗</a>`
            : ''
        }
      </div>
    `;

    tabsEl.querySelectorAll('[data-hero-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroIdx = Number(btn.getAttribute('data-hero-idx'));
        renderHeroPlate();
      });
    });

    if (openBtn) {
      openBtn.onclick = () => openDrawer(current.id);
    }
  }

  /* ------------------------------------------------------------------------
     Case Studies Archive (Filter + Gallery / Index / Deck)
     ------------------------------------------------------------------------ */
  function renderFilters() {
    const strip = document.getElementById('filter-strip');
    if (!strip) return;
    strip.innerHTML = FILTER_OPTIONS.map(
      (opt) =>
        `<button type="button" role="tab" aria-selected="${state.activeFilter === opt}" class="filter-btn ${
          state.activeFilter === opt ? 'is-active' : ''
        }" data-filter="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
    ).join('');

    strip.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFilter = btn.getAttribute('data-filter');
        renderFilters();
        renderWorkStage();
      });
    });

    document.querySelectorAll('#view-switcher [data-view]').forEach((btn) => {
      const active = btn.getAttribute('data-view') === state.viewMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function bindViewSwitcher() {
    document.querySelectorAll('#view-switcher [data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.getAttribute('data-view');
        renderFilters();
        renderWorkStage();
      });
    });
  }

  function renderWorkStage() {
    const stage = document.getElementById('work-stage');
    const countEl = document.getElementById('work-count');
    if (!stage) return;

    const list = filteredStudies();
    if (countEl) {
      const shown = String(list.length).padStart(2, '0');
      const total = String(CASE_STUDIES.length).padStart(2, '0');
      countEl.textContent = `${shown} / ${total} Entries`;
    }

    if (state.viewMode === 'index') {
      const activePreview = list.find((s) => s.id === state.previewStudyId) || list[0];
      state.previewStudyId = activePreview ? activePreview.id : null;

      stage.innerHTML = `
        <div class="ledger-wrap">
          <div class="ledger-list">
            ${list
              .map(
                (s) => `
                <article class="ledger-row ${
                  activePreview && s.id === activePreview.id ? 'is-previewed' : ''
                }" data-open-study="${s.id}" data-preview-study="${s.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(
                  s.title
                )}">
                  <span class="ledger-row__num tabular">${s.index}</span>
                  <span class="ledger-row__title">${escapeHtml(s.shortTitle)}</span>
                  <span class="ledger-row__cat">${escapeHtml(s.category)}</span>
                  <span class="ledger-row__year tabular">${escapeHtml(s.year)}</span>
                  <span class="ledger-row__arrow" aria-hidden="true">${arrowSvg(14)}</span>
                </article>`
              )
              .join('')}
          </div>
          ${
            activePreview
              ? `<aside class="ledger-preview" id="ledger-preview">
                  <div class="ledger-preview__img">
                    <img src="${activePreview.image}" alt="${escapeHtml(activePreview.imageAlt)}" />
                  </div>
                  <div class="ledger-preview__caption">
                    <div class="mono-label" style="color: var(--signal); font-size: 0.68rem;">
                      ${activePreview.index} · ${escapeHtml(activePreview.context)}
                    </div>
                    <h3 class="ledger-preview__title">${escapeHtml(activePreview.shortTitle)}</h3>
                    <p class="ledger-preview__desc">${escapeHtml(activePreview.summary)}</p>
                    ${
                      activePreview.liveUrl
                        ? `<div style="margin-top:0.9rem;"><a href="${activePreview.liveUrl}" target="_blank" rel="noopener noreferrer" class="live-demo-link">Live Demo ↗</a></div>`
                        : ''
                    }
                  </div>
                </aside>`
              : ''
          }
        </div>
      `;

      stage.querySelectorAll('[data-preview-study]').forEach((row) => {
        row.addEventListener('mouseenter', () => {
          const id = row.getAttribute('data-preview-study');
          if (id === state.previewStudyId) return;
          state.previewStudyId = id;
          const study = list.find((s) => s.id === id);
          const preview = document.getElementById('ledger-preview');
          if (study && preview) {
            stage.querySelectorAll('.ledger-row').forEach((r) => {
              r.classList.toggle('is-previewed', r.getAttribute('data-preview-study') === id);
            });
            preview.innerHTML = `
              <div class="ledger-preview__img">
                <img src="${study.image}" alt="${escapeHtml(study.imageAlt)}" />
              </div>
              <div class="ledger-preview__caption">
                <div class="mono-label" style="color: var(--signal); font-size: 0.68rem;">
                  ${study.index} · ${escapeHtml(study.context)}
                </div>
                <h3 class="ledger-preview__title">${escapeHtml(study.shortTitle)}</h3>
                <p class="ledger-preview__desc">${escapeHtml(study.summary)}</p>
                ${
                  study.liveUrl
                    ? `<div style="margin-top:0.9rem;"><a href="${study.liveUrl}" target="_blank" rel="noopener noreferrer" class="live-demo-link">Live Demo ↗</a></div>`
                    : ''
                }
              </div>
            `;
          }
        });
      });
    } else if (state.viewMode === 'deck') {
      stage.innerHTML = `<div class="deck-grid">${list
        .map((study) => renderCasePlate(study, false))
        .join('')}</div>`;
    } else {
      stage.innerHTML = `<div class="gallery-grid">${list
        .map((study, idx) => renderCasePlate(study, state.activeFilter === 'All' && idx === 0))
        .join('')}</div>`;
    }

    stage.querySelectorAll('[data-stop-card]').forEach((link) => {
      link.addEventListener('click', (e) => e.stopPropagation());
    });

    stage.querySelectorAll('[data-open-study]').forEach((el) => {
      const open = () => openDrawer(el.getAttribute('data-open-study'));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderCasePlate(study, isLead) {
    return `
      <article class="case-plate ${isLead ? 'case-plate--lead' : ''}" data-open-study="${
        study.id
      }" tabindex="0" role="button" aria-label="Read case study: ${escapeHtml(study.title)}">
        <div class="case-plate__media">
          <img src="${study.image}" alt="${escapeHtml(study.imageAlt)}" loading="${
            isLead ? 'eager' : 'lazy'
          }" />
          <span class="case-plate__badge">${study.index} / ${escapeHtml(study.category)}</span>
        </div>
        <div class="case-plate__body">
          <div>
            <div class="case-plate__meta">
              <span class="case-plate__num tabular">${study.index}</span>
              <span>·</span>
              <span>${escapeHtml(study.context)}</span>
              <span>·</span>
              <span class="tabular">${escapeHtml(study.year)}</span>
            </div>
            <h3 class="case-plate__title">${escapeHtml(study.title)}</h3>
            <p class="case-plate__summary">${escapeHtml(study.summary)}</p>
          </div>
          <div class="case-plate__foot">
            <span class="case-plate__stack">${escapeHtml(study.stack.slice(0, 3).join(' · '))}</span>
            <div class="case-plate__actions">
              ${
                study.liveUrl
                  ? `<a href="${study.liveUrl}" target="_blank" rel="noopener noreferrer" class="live-demo-link" data-stop-card>Live Demo ↗</a>`
                  : ''
              }
              <span class="case-plate__cta">
                <span>Read Spec</span>
                ${arrowSvg(14)}
              </span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     System Bench (Dark-Room Build Lab)
     ------------------------------------------------------------------------ */
  function renderBench() {
    const stagesEl = document.getElementById('bench-stages');
    const pipeEl = document.getElementById('bench-pipeline');
    const fileEl = document.getElementById('bench-filename');
    const codeEl = document.getElementById('bench-code');
    if (!stagesEl || !fileEl || !codeEl) return;

    const current = CRAFT_STAGES.find((s) => s.id === state.benchStageId) || CRAFT_STAGES[0];

    stagesEl.innerHTML = CRAFT_STAGES.map((stage) => {
      const active = stage.id === current.id;
      return `
        <button type="button" class="bench-stage ${active ? 'is-active' : ''}" data-bench-id="${
          stage.id
        }" aria-expanded="${active}">
          <span class="bench-stage__num tabular">${stage.index}</span>
          <div>
            <h3 class="bench-stage__title">${escapeHtml(stage.title)}</h3>
            <p class="bench-stage__sub">${escapeHtml(stage.subtitle)}</p>
            <div class="bench-stage__detail">
              <p class="bench-stage__desc">${escapeHtml(stage.description)}</p>
              <div class="bench-stage__deliverables">
                ${stage.deliverables
                  .map(
                    (d, i) =>
                      `<span class="signal-chip ${i === 0 ? 'signal-chip--accent' : ''}">${escapeHtml(
                        d
                      )}</span>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </button>
      `;
    }).join('');

    if (pipeEl) {
      pipeEl.innerHTML = CRAFT_STAGES.map(
        (stage) =>
          `<div class="pipeline-node ${stage.id === current.id ? 'is-active' : ''}"><span>${
            stage.index
          } · ${escapeHtml(stage.label)}</span></div>`
      ).join('');
    }

    fileEl.textContent = current.filename;
    codeEl.innerHTML = renderCodeLines(current.snippet, current.lang);

    stagesEl.querySelectorAll('[data-bench-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.benchStageId = btn.getAttribute('data-bench-id');
        renderBench();
      });
    });

    const copyBtn = document.getElementById('bench-copy-btn');
    const copyLabel = document.getElementById('bench-copy-label');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        const ok = await copyText(current.snippet, `Copied ${current.filename}`);
        if (ok && copyLabel) {
          copyLabel.textContent = 'Copied';
          window.setTimeout(() => {
            copyLabel.textContent = 'Copy';
          }, 1600);
        }
      };
    }
  }

  /* ------------------------------------------------------------------------
     Experience & Role-Filtered Capability Matrix
     ------------------------------------------------------------------------ */
  function renderExperience() {
    const el = document.getElementById('experience-list');
    if (!el) return;
    el.innerHTML = EXPERIENCE.map(
      (entry) => `
      <article class="exp-entry reveal is-in">
        <div class="exp-entry__top">
          <h3 class="exp-entry__role">${escapeHtml(entry.role)}</h3>
          <span class="exp-entry__period">${escapeHtml(entry.period)}</span>
        </div>
        <p class="exp-entry__org">${escapeHtml(entry.organization)} <span>· ${escapeHtml(
          entry.location
        )}</span></p>
        <p class="exp-entry__summary">${escapeHtml(entry.summary)}</p>
        ${
          entry.highlights.length
            ? `<ul class="exp-entry__bullets">${entry.highlights
                .map((h) => `<li>${escapeHtml(h)}</li>`)
                .join('')}</ul>`
            : ''
        }
      </article>
    `
    ).join('');
  }

  function renderCertifications() {
    const el = document.getElementById('certifications-list');
    if (!el) return;
    el.innerHTML = CERTIFICATIONS.map(
      (cert) => `
      <div class="cert-item">
        <span class="cert-item__issuer">${escapeHtml(cert.issuer)}</span>
        <h4 class="cert-item__title">${escapeHtml(cert.title)}</h4>
      </div>`
    ).join('');
  }

  function renderSkills() {
    const strip = document.getElementById('role-lens-strip');
    const grid = document.getElementById('skills-grid');
    if (!strip || !grid) return;

    strip.innerHTML = ROLE_LENSES.map(
      (lens) =>
        `<button type="button" role="tab" aria-selected="${state.roleLens === lens}" class="filter-btn ${
          state.roleLens === lens ? 'is-active' : ''
        }" data-lens="${escapeHtml(lens)}">${escapeHtml(lens)}</button>`
    ).join('');

    grid.innerHTML = SKILL_GROUPS.map((group) => {
      const active = group.roleLens.includes(state.roleLens);
      return `
        <div class="skill-cell ${active ? '' : 'is-dimmed'}">
          <div>
            <div class="skill-cell__index tabular">${group.index}</div>
            <h4 class="skill-cell__title">${escapeHtml(group.label)}</h4>
            <p class="skill-cell__note">${escapeHtml(group.note)}</p>
          </div>
          <ul class="skill-cell__list">
            ${group.skills.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');

    strip.querySelectorAll('[data-lens]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.roleLens = btn.getAttribute('data-lens');
        renderSkills();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Monograph Slide-Over Drawer
     ------------------------------------------------------------------------ */
  function openDrawer(studyId) {
    const study = CASE_STUDIES.find((s) => s.id === studyId);
    if (!study) return;
    state.selectedStudyId = study.id;
    state.drawerStageIdx = 0;

    const drawer = document.getElementById('case-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    renderDrawerContent();
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const scroll = drawer.querySelector('.drawer__scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function closeDrawer() {
    state.selectedStudyId = null;
    const drawer = document.getElementById('case-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawerContent() {
    const study = CASE_STUDIES.find((s) => s.id === state.selectedStudyId);
    if (!study) return;

    const idx = CASE_STUDIES.findIndex((s) => s.id === study.id);
    const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
    const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
    const activeStage = study.architecture[state.drawerStageIdx] || study.architecture[0];

    document.getElementById('drawer-crumbs').innerHTML = `
      <strong>CASE ${study.index}</strong>
      <span>/</span>
      <span>${escapeHtml(study.category)}</span>
      <span>/</span>
      <span class="tabular">${escapeHtml(study.year)}</span>
    `;

    const specMarkup =
      study.specKind === 'code' && study.codeSnippet
        ? `<div class="code-terminal">
            <div class="code-terminal__bar">
              <div class="code-terminal__left">
                <span class="terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="code-terminal__file">${escapeHtml(study.codeSnippet.filename)}</span>
              </div>
              <button type="button" class="copy-btn" id="drawer-copy-code">Copy</button>
            </div>
            <pre class="code-terminal__pre" style="min-height: 0;">${renderCodeLines(
              study.codeSnippet.content,
              study.codeSnippet.lang
            )}</pre>
          </div>`
        : `<div class="spec-table-wrap">
            <table class="spec-table">
              <tbody>
                ${study.specRows
                  .map(
                    (row) => `
                  <tr>
                    <td class="spec-method">${escapeHtml(row.label)}</td>
                    <td class="spec-target">${escapeHtml(row.target)}</td>
                    <td style="color: var(--ink-secondary);">${escapeHtml(row.detail)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`;

    document.getElementById('drawer-content').innerHTML = `
      <div class="drawer__hero">
        <div class="mono-label" style="color: var(--ink-muted);">
          ${escapeHtml(study.context)} · ${escapeHtml(study.role)}
        </div>
        <h2 class="drawer__title" id="drawer-title">${escapeHtml(study.title)}</h2>
        <p class="drawer__lead">${escapeHtml(study.summary)}</p>

        <div class="drawer__cover">
          <img src="${study.image}" alt="${escapeHtml(study.imageAlt)}" />
        </div>

        <div class="drawer__metrics">
          ${study.metrics
            .map(
              (m) => `
            <div class="drawer-metric">
              <div class="drawer-metric__val tabular">${escapeHtml(m.value)}</div>
              <div class="drawer-metric__label">${escapeHtml(m.label)}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="drawer__stack">
          ${study.stack.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join('')}
        </div>

        <div class="drawer__hero-actions">
          ${
            study.liveUrl
              ? `<a href="${study.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--signal">Open Live Demo ↗</a>`
              : ''
          }
          <a href="${study.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-bone">Source on GitHub ↗</a>
        </div>
      </div>

      <div class="drawer__body">
        <div class="drawer-cols">
          <div>
            <h3 class="drawer-sec-title">01 · Context &amp; Problem</h3>
            <p class="drawer-text">${escapeHtml(study.problem)}</p>
          </div>
          <div>
            <h3 class="drawer-sec-title">02 · Engineering Approach</h3>
            <p class="drawer-text">${escapeHtml(study.approach)}</p>
          </div>
        </div>

        <div>
          <h3 class="drawer-sec-title">03 · Interactive System Flow</h3>
          <div class="stepper-grid">
            ${study.architecture
              .map(
                (st, i) => `
              <button type="button" class="stepper-btn ${
                i === state.drawerStageIdx ? 'is-active' : ''
              }" data-step-idx="${i}" aria-pressed="${i === state.drawerStageIdx}">
                <span class="stepper-btn__step tabular">STAGE ${st.step}</span>
                <span class="stepper-btn__label">${escapeHtml(st.label)}</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="stepper-panel">
            <p class="drawer-text" style="max-width: 56ch; color: var(--ink);">${escapeHtml(
              activeStage.detail
            )}</p>
            <span class="stepper-artifact">${escapeHtml(activeStage.artifact)}</span>
          </div>
        </div>

        <div>
          <h3 class="drawer-sec-title">04 · ${escapeHtml(study.specTitle)}</h3>
          ${specMarkup}
        </div>

        <div class="drawer-cols">
          <div>
            <h3 class="drawer-sec-title">05 · Key Decisions</h3>
            <ul class="drawer-decisions">
              ${study.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="drawer-sec-title">06 · Outcome</h3>
            <p class="drawer-text">${escapeHtml(study.outcome)}</p>
            <div style="margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.65rem;">
              ${
                study.liveUrl
                  ? `<a href="${study.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--signal">Live Demo ↗</a>`
                  : ''
              }
              <button type="button" class="btn btn--obsidian" id="drawer-discuss-btn">
                Discuss This Project
              </button>
              <a href="${study.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-bone">
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('drawer-footer').innerHTML = `
      <button type="button" class="drawer-nav-btn" data-nav-study="${prev.id}">
        <span aria-hidden="true">←</span>
        <div>
          <small>Previous</small>
          <span>${escapeHtml(prev.shortTitle)}</span>
        </div>
      </button>
      <button type="button" class="drawer-nav-btn" style="text-align: right;" data-nav-study="${next.id}">
        <div>
          <small>Next</small>
          <span>${escapeHtml(next.shortTitle)}</span>
        </div>
        <span aria-hidden="true">→</span>
      </button>
    `;

    document.querySelectorAll('[data-step-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drawerStageIdx = Number(btn.getAttribute('data-step-idx'));
        renderDrawerContent();
      });
    });

    const copyCodeBtn = document.getElementById('drawer-copy-code');
    if (copyCodeBtn && study.codeSnippet) {
      copyCodeBtn.addEventListener('click', () =>
        copyText(study.codeSnippet.content, `Copied ${study.codeSnippet.filename}`)
      );
    }

    const discussBtn = document.getElementById('drawer-discuss-btn');
    if (discussBtn) {
      discussBtn.addEventListener('click', () => {
        state.inquiryType = study.inquiryTopic;
        state.referenceCaseStudy = study.title;
        state.latestReceipt = null;
        renderInquiryForm();
        closeDrawer();
        window.setTimeout(() => {
          document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      });
    }

    document.querySelectorAll('[data-nav-study]').forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn.getAttribute('data-nav-study')));
    });
  }

  /* ------------------------------------------------------------------------
     Two-Tone Inquiry Studio
     ------------------------------------------------------------------------ */
  function formatMailtoUrl(inq) {
    const subject = `${inq.type} — ${inq.name}${
      inq.referenceCaseStudy ? ` (Re: ${inq.referenceCaseStudy})` : ''
    }`;
    const body = [
      `Reference: ${inq.id}`,
      `Inquiry Type: ${inq.type}`,
      `Name: ${inq.name}`,
      `Email: ${inq.email}`,
      inq.organization ? `Organization: ${inq.organization}` : null,
      `Timeline: ${inq.timeline}`,
      inq.referenceCaseStudy ? `Related Case Study: ${inq.referenceCaseStudy}` : null,
      '',
      'Message:',
      inq.message,
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      body
    )}`;
  }

  function formatBriefText(inq) {
    return [
      `Inquiry Reference: ${inq.id}`,
      `Submitted: ${new Date(inq.submittedAt).toLocaleString()}`,
      `Type: ${inq.type}`,
      `From: ${inq.name} <${inq.email}>`,
      inq.organization ? `Organization: ${inq.organization}` : null,
      `Timeline: ${inq.timeline}`,
      inq.referenceCaseStudy ? `Related Case Study: ${inq.referenceCaseStudy}` : null,
      '',
      inq.message,
    ]
      .filter(Boolean)
      .join('\n');
  }

  function renderSavedReceipts() {
    const wrap = document.getElementById('saved-receipts-wrap');
    const toggleBtn = document.getElementById('receipts-toggle-btn');
    const listEl = document.getElementById('receipts-list');
    if (!wrap || !toggleBtn || !listEl) return;

    if (state.savedInquiries.length === 0) {
      wrap.hidden = true;
      return;
    }

    wrap.hidden = false;
    toggleBtn.textContent = state.showReceipts
      ? 'Hide saved receipts on this device'
      : `View saved receipts (${state.savedInquiries.length})`;
    toggleBtn.onclick = () => {
      state.showReceipts = !state.showReceipts;
      renderSavedReceipts();
    };

    listEl.hidden = !state.showReceipts;
    listEl.innerHTML = state.savedInquiries
      .map(
        (entry) => `
      <div class="receipt-item">
        <div>
          <span class="receipt-item__id tabular">${escapeHtml(entry.id)}</span>
          <span style="color: var(--paper-muted);"> · </span>
          <strong style="color: #fff;">${escapeHtml(entry.type)}</strong>
          <div style="color: var(--paper-secondary); margin-top: 0.2rem;">${escapeHtml(
            entry.name
          )}</div>
        </div>
        <button type="button" class="receipt-item__del" data-del-receipt="${escapeHtml(
          entry.id
        )}" aria-label="Remove receipt ${escapeHtml(entry.id)}">✕</button>
      </div>`
      )
      .join('');

    listEl.querySelectorAll('[data-del-receipt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del-receipt');
        persistInquiries(state.savedInquiries.filter((e) => e.id !== id));
        renderSavedReceipts();
      });
    });
  }

  function renderInquiryForm() {
    const mount = document.getElementById('inquiry-form-mount');
    if (!mount) return;

    if (state.latestReceipt) {
      const r = state.latestReceipt;
      const delivered = r.deliveryStatus === 'sent';
      const needsActivation = r.deliveryStatus === 'activation';
      const badgeHtml = delivered
        ? `<span class="delivery-badge">✓ Delivered to ${escapeHtml(PROFILE.email)}</span>`
        : needsActivation
          ? `<span class="delivery-badge delivery-badge--warn">Action needed: First-time FormSubmit activation sent to ${escapeHtml(
              PROFILE.email
            )}</span>`
          : `<span class="delivery-badge delivery-badge--warn">Saved locally — use Email App fallback below</span>`;

      const headingText = delivered
        ? 'Message sent successfully'
        : 'Message saved & ready to send';

      const subtitleText = delivered
        ? `Thanks, ${escapeHtml(r.name)}. Your message has been sent directly to ${escapeHtml(
            PROFILE.email
          )}. Expect a reply within 24 hours.`
        : needsActivation
          ? `A one-time activation email was dispatched to ${escapeHtml(
              PROFILE.email
            )}. After confirming it once, all future submissions arrive automatically. You can also send directly via your email app below.`
          : `Could not reach the mail relay automatically from this browser. Click "Open in Email App" or "Copy Brief" to send directly to ${escapeHtml(
              PROFILE.email
            )}.`;

      mount.innerHTML = `
        <div class="receipt-box">
          <div class="receipt-head">
            <span class="receipt-check" aria-hidden="true">${delivered ? '✓' : '!'}</span>
            <div>
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.6rem;">
                <span class="mono-label tabular" style="color: var(--signal);">Receipt ${escapeHtml(
                  r.id
                )}</span>
                ${badgeHtml}
              </div>
              <h3 style="margin: 0.45rem 0 0; font-family: var(--font-display); font-size: 1.55rem; font-weight: 600;">
                ${headingText}
              </h3>
              <p style="margin: 0.5rem 0 0; font-size: 0.9rem; color: var(--ink-secondary); line-height: 1.6;">
                ${subtitleText}
              </p>
            </div>
          </div>

          <div class="receipt-summary">
            <div class="receipt-summary__meta">
              <span><strong>Type:</strong> ${escapeHtml(r.type)}</span>
              <span><strong>Timeline:</strong> ${escapeHtml(r.timeline)}</span>
              ${
                r.referenceCaseStudy
                  ? `<span><strong>Case Study:</strong> ${escapeHtml(r.referenceCaseStudy)}</span>`
                  : ''
              }
            </div>
            <p class="receipt-summary__msg">${escapeHtml(r.message)}</p>
          </div>

          <div class="receipt-actions">
            <a href="${formatMailtoUrl(r)}" class="btn ${
              delivered ? 'btn--obsidian' : 'btn--signal'
            }">Open in Email App</a>
            <button type="button" class="btn btn--outline-bone" id="receipt-copy-btn">Copy Brief</button>
            <button type="button" style="padding: 0.75rem 0.9rem; font-size: 0.85rem; color: var(--ink-secondary);" id="receipt-new-btn">Send another message</button>
          </div>
        </div>
      `;

      document.getElementById('receipt-copy-btn').addEventListener('click', () =>
        copyText(formatBriefText(r), 'Message copied')
      );
      document.getElementById('receipt-new-btn').addEventListener('click', () => {
        state.latestReceipt = null;
        renderInquiryForm();
      });
      return;
    }

    const errs = state.formErrors;
    const vals = state.formValues;

    mount.innerHTML = `
      <form id="inquiry-form" novalidate class="form-grid">
        ${
          state.referenceCaseStudy
            ? `<div class="context-banner">
                <span>Referencing: <strong>${escapeHtml(state.referenceCaseStudy)}</strong></span>
                <button type="button" id="clear-context-btn" aria-label="Clear referenced project">✕</button>
              </div>`
            : ''
        }

        <div>
          <span class="field-label">What are you reaching out about?</span>
          <div class="type-grid" role="radiogroup" aria-label="Inquiry type">
            ${INQUIRY_TYPES.map(
              (opt) => `
              <button type="button" role="radio" aria-checked="${state.inquiryType === opt}"
                class="type-chip ${state.inquiryType === opt ? 'is-active' : ''}"
                data-inq-type="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
            ).join('')}
          </div>
        </div>

        <div class="form-row-2">
          <div>
            <label class="field-label" for="inq-name">Full Name <span class="field-req">*</span></label>
            <input id="inq-name" type="text" autocomplete="name" placeholder="Priya Nair"
              value="${escapeHtml(vals.name)}"
              class="field-input ${errs.name ? 'has-error' : ''}" />
            ${errs.name ? `<div class="field-error">${escapeHtml(errs.name)}</div>` : ''}
          </div>
          <div>
            <label class="field-label" for="inq-email">Email Address <span class="field-req">*</span></label>
            <input id="inq-email" type="email" autocomplete="email" placeholder="priya@company.com"
              value="${escapeHtml(vals.email)}"
              class="field-input ${errs.email ? 'has-error' : ''}" />
            ${errs.email ? `<div class="field-error">${escapeHtml(errs.email)}</div>` : ''}
          </div>
        </div>

        <div class="form-row-2">
          <div>
            <label class="field-label" for="inq-org">Company or Organization</label>
            <input id="inq-org" type="text" autocomplete="organization" placeholder="Optional"
              value="${escapeHtml(vals.organization)}" class="field-input" />
          </div>
          <div>
            <label class="field-label" for="inq-timeline">Target Timeline</label>
            <select id="inq-timeline" class="field-select">
              ${TIMELINE_OPTIONS.map(
                (t) =>
                  `<option value="${escapeHtml(t)}" ${
                    vals.timeline === t ? 'selected' : ''
                  }>${escapeHtml(t)}</option>`
              ).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="field-label" for="inq-message">
            <span>Role Details or Project Scope <span class="field-req">*</span></span>
            <span class="mono-label tabular" style="color: var(--ink-muted); font-size: 0.68rem;" id="msg-char-count">${vals.message.length} / 1200</span>
          </label>
          <textarea id="inq-message" rows="4" maxlength="1200"
            placeholder="Share the role stack, team context, or application scope you would like to discuss..."
            class="field-textarea ${errs.message ? 'has-error' : ''}">${escapeHtml(
              vals.message
            )}</textarea>
          ${errs.message ? `<div class="field-error">${escapeHtml(errs.message)}</div>` : ''}
        </div>

        <div class="form-foot">
          <span class="form-hint">Sent directly to ${escapeHtml(PROFILE.email)} with a local receipt saved for you.</span>
          <button type="submit" class="btn btn--signal ${
            state.isSending ? 'btn--loading' : ''
          }" ${state.isSending ? 'disabled' : ''}>
            ${
              state.isSending
                ? '<span class="btn-spinner" aria-hidden="true"></span><span>Sending…</span>'
                : '<span>Send Message</span>'
            }
          </button>
        </div>
      </form>
    `;

    mount.querySelectorAll('[data-inq-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.inquiryType = btn.getAttribute('data-inq-type');
        renderInquiryForm();
      });
    });

    const clearBtn = document.getElementById('clear-context-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.referenceCaseStudy = null;
        renderInquiryForm();
      });
    }

    const nameEl = document.getElementById('inq-name');
    const emailEl = document.getElementById('inq-email');
    const orgEl = document.getElementById('inq-org');
    const tlEl = document.getElementById('inq-timeline');
    const msgEl = document.getElementById('inq-message');
    const countEl = document.getElementById('msg-char-count');

    nameEl.addEventListener('input', (e) => {
      state.formValues.name = e.target.value;
      delete state.formErrors.name;
    });
    emailEl.addEventListener('input', (e) => {
      state.formValues.email = e.target.value;
      delete state.formErrors.email;
    });
    orgEl.addEventListener('input', (e) => {
      state.formValues.organization = e.target.value;
    });
    tlEl.addEventListener('change', (e) => {
      state.formValues.timeline = e.target.value;
    });
    msgEl.addEventListener('input', (e) => {
      state.formValues.message = e.target.value;
      delete state.formErrors.message;
      if (countEl) countEl.textContent = `${e.target.value.length} / 1200`;
    });

    document.getElementById('inquiry-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.isSending) return;
      const v = state.formValues;
      const errors = {};
      if (!v.name.trim() || v.name.trim().length < 2) {
        errors.name = 'Please enter your full name.';
      }
      if (!v.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
        errors.email = 'Please enter a valid email address.';
      }
      if (!v.message.trim() || v.message.trim().length < 8) {
        errors.message = 'Please share a short message (at least 8 characters).';
      }
      if (Object.keys(errors).length) {
        state.formErrors = errors;
        renderInquiryForm();
        return;
      }

      const receipt = {
        id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
        submittedAt: new Date().toISOString(),
        type: state.inquiryType,
        name: v.name.trim(),
        email: v.email.trim(),
        organization: v.organization.trim(),
        timeline: v.timeline,
        referenceCaseStudy: state.referenceCaseStudy,
        message: v.message.trim(),
        deliveryStatus: 'fallback',
      };

      state.isSending = true;
      renderInquiryForm();

      try {
        const res = await fetch(PROFILE.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `${receipt.type} — ${receipt.name} (${receipt.id})`,
            _replyto: receipt.email,
            _template: 'table',
            _captcha: 'false',
            Reference: receipt.id,
            Inquiry_Type: receipt.type,
            Name: receipt.name,
            Email: receipt.email,
            Organization: receipt.organization || 'Not specified',
            Timeline: receipt.timeline,
            Related_Project: receipt.referenceCaseStudy || 'General',
            Message: receipt.message,
          }),
        });
        const data = await res.json().catch(() => ({}));
        const msg = String(data.message || '').toLowerCase();
        if (res.ok && (data.success === true || data.success === 'true')) {
          receipt.deliveryStatus = 'sent';
        } else if (msg.includes('activation') || msg.includes('confirm')) {
          receipt.deliveryStatus = 'activation';
        } else {
          receipt.deliveryStatus = 'fallback';
        }
      } catch {
        receipt.deliveryStatus = 'fallback';
      }

      state.isSending = false;
      persistInquiries([receipt, ...state.savedInquiries].slice(0, 10));
      state.latestReceipt = receipt;
      state.formErrors = {};
      state.referenceCaseStudy = null;
      state.formValues = { name: '', email: '', organization: '', timeline: TIMELINE_OPTIONS[0], message: '' };
      renderSavedReceipts();
      renderInquiryForm();
      showToast(
        receipt.deliveryStatus === 'sent'
          ? `Message ${receipt.id} sent to inbox`
          : `Message ${receipt.id} saved — check email options`
      );
    });
  }

  /* ------------------------------------------------------------------------
     Command Palette (⌘K)
     ------------------------------------------------------------------------ */
  function getCommandItems() {
    const items = [
      ...CASE_STUDIES.map((s) => ({
        group: 'Case Studies',
        label: `${s.index} · ${s.shortTitle}`,
        hint: s.category,
        run: () => openDrawer(s.id),
      })),
      { group: 'Navigate', label: 'Selected Archive', hint: '#work', run: () => jumpTo('work') },
      { group: 'Navigate', label: 'System Bench (Code Lab)', hint: '#lab', run: () => jumpTo('lab') },
      { group: 'Navigate', label: 'Experience & Skills', hint: '#profile', run: () => jumpTo('profile') },
      { group: 'Navigate', label: 'Start an Inquiry', hint: '#inquire', run: () => jumpTo('inquire') },
      {
        group: 'Actions',
        label: 'Switch Archive to Gallery View',
        hint: 'View',
        run: () => switchArchiveView('gallery'),
      },
      {
        group: 'Actions',
        label: 'Switch Archive to Index Ledger',
        hint: 'View',
        run: () => switchArchiveView('index'),
      },
      {
        group: 'Actions',
        label: 'Copy Direct Email',
        hint: PROFILE.email,
        run: () => copyText(PROFILE.email, 'Email copied to clipboard'),
      },
      {
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Mohamed_Afzal_Resume.pdf';
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      },
      {
        group: 'Actions',
        label: 'View Resume in New Tab',
        hint: 'Open',
        run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      ...CASE_STUDIES.filter((s) => s.liveUrl).map((s) => ({
        group: 'Live Demos',
        label: `Launch ${s.shortTitle}`,
        hint: '↗ Live',
        run: () => window.open(s.liveUrl, '_blank', 'noopener,noreferrer'),
      })),
    ];
    const q = state.cmdQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }

  function jumpTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function switchArchiveView(mode) {
    state.viewMode = mode;
    renderFilters();
    renderWorkStage();
    jumpTo('work');
  }

  function openCmdPalette() {
    state.cmdOpen = true;
    state.cmdQuery = '';
    state.cmdSelectedIdx = 0;
    const backdrop = document.getElementById('cmd-backdrop');
    const input = document.getElementById('cmd-input');
    backdrop.classList.add('is-open');
    input.value = '';
    renderCmdResults();
    window.setTimeout(() => input.focus(), 20);
  }

  function closeCmdPalette() {
    state.cmdOpen = false;
    document.getElementById('cmd-backdrop').classList.remove('is-open');
  }

  function renderCmdResults() {
    const container = document.getElementById('cmd-results');
    const items = getCommandItems();
    if (!items.length) {
      container.innerHTML = `<div style="padding: 1.5rem; text-align: center; font-size: 0.86rem; color: var(--paper-muted);">No matching commands</div>`;
      return;
    }
    if (state.cmdSelectedIdx >= items.length) state.cmdSelectedIdx = 0;

    let html = '';
    let lastGroup = '';
    items.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="cmd-group-label">${escapeHtml(item.group)}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button type="button" class="cmd-item ${
          idx === state.cmdSelectedIdx ? 'is-selected' : ''
        }" data-cmd-idx="${idx}">
          <span>${escapeHtml(item.label)}</span>
          <span class="cmd-item__hint">${escapeHtml(item.hint)}</span>
        </button>`;
    });
    container.innerHTML = html;

    container.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cmd-idx'));
        closeCmdPalette();
        items[idx]?.run();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Global Events & Bootstrap
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    document.getElementById('drawer-close-btn')?.addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);
    document.getElementById('print-resume-btn')?.addEventListener('click', () => window.print());
    document
      .getElementById('copy-email-btn')
      ?.addEventListener('click', () => copyText(PROFILE.email, 'Email copied to clipboard'));

    document.getElementById('cmd-open-btn')?.addEventListener('click', openCmdPalette);
    document.getElementById('cmd-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeCmdPalette();
    });
    document.getElementById('cmd-input')?.addEventListener('input', (e) => {
      state.cmdQuery = e.target.value;
      state.cmdSelectedIdx = 0;
      renderCmdResults();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        state.cmdOpen ? closeCmdPalette() : openCmdPalette();
        return;
      }

      if (state.cmdOpen) {
        const items = getCommandItems();
        if (e.key === 'Escape') {
          closeCmdPalette();
        } else if (e.key === 'ArrowDown' && items.length) {
          e.preventDefault();
          state.cmdSelectedIdx = (state.cmdSelectedIdx + 1) % items.length;
          renderCmdResults();
        } else if (e.key === 'ArrowUp' && items.length) {
          e.preventDefault();
          state.cmdSelectedIdx = (state.cmdSelectedIdx - 1 + items.length) % items.length;
          renderCmdResults();
        } else if (e.key === 'Enter' && items[state.cmdSelectedIdx]) {
          e.preventDefault();
          const chosen = items[state.cmdSelectedIdx];
          closeCmdPalette();
          chosen.run();
        }
        return;
      }

      if (state.selectedStudyId) {
        const idx = CASE_STUDIES.findIndex((s) => s.id === state.selectedStudyId);
        if (e.key === 'Escape') {
          closeDrawer();
        } else if (e.key === 'ArrowRight') {
          openDrawer(CASE_STUDIES[(idx + 1) % CASE_STUDIES.length].id);
        } else if (e.key === 'ArrowLeft') {
          openDrawer(CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length].id);
        }
      }
    });
  }

  function init() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateClock();
    window.setInterval(updateClock, 30000);

    renderHeroPlate();
    renderFilters();
    bindViewSwitcher();
    renderWorkStage();
    renderBench();
    renderExperience();
    renderSkills();
    renderCertifications();
    renderSavedReceipts();
    renderInquiryForm();
    bindGlobalEvents();
    initScrollMechanics();
    initRevealObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
