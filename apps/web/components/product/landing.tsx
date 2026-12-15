"use client";
import AppLink from "next/link";
import { useState } from "react";
import {
  InvestigationDemo,
  AutomationDemo,
  WorkflowGallery,
} from "./demonstrations";
export function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main" onClick={() => setMenuOpen(false)}>
        Skip to content
      </a>
      <main id="main">
        <div className="cinema-wrap">
          <header className="nav">
            <a
              className="brand"
              href="#"
              aria-label="TraceOps home"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mark">◈</span> TraceOps
            </a>
            <nav
              aria-label="Main navigation"
              className={menuOpen ? "open" : ""}
            >
              <a href="#workflow" onClick={() => setMenuOpen(false)}>
                Experience
              </a>
              <a href="#intelligence" onClick={() => setMenuOpen(false)}>
                Intelligence
              </a>
              <a href="#automations" onClick={() => setMenuOpen(false)}>
                Automations
              </a>
              <a href="#connections" onClick={() => setMenuOpen(false)}>
                MCP
              </a>
              <a href="#engineering" onClick={() => setMenuOpen(false)}>
                Engineering
              </a>
            </nav>
            <AppLink prefetch={false} className="nav-cta" href="/app">
              Enter workspace <span>↗</span>
            </AppLink>
            <button
              className="menu"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              ☰
            </button>
          </header>
          <section className="hero cinematic">
            <div className="hero-kicker">
              <span className="tiny-signal"></span> AI INCIDENT INVESTIGATION /
              HUMAN APPROVAL
            </div>
            <h1>
              SEE THE SIGNAL.
              <br />
              <span>OWN THE DECISION.</span>
            </h1>
            <div className="hero-orbit" aria-hidden="true">
              <div className="orbit-ring ring-one"></div>
              <div className="orbit-ring ring-two"></div>
              <span className="orbit-coordinate">EVIDENCE → DECISION</span>
            </div>
            <div className="hero-object">
              <div className="object-halo" aria-hidden="true"></div>
              <div className="evidence-leaf leaf-policy" aria-hidden="true">
                <span>01 / COMPANY POLICY</span>
                <strong>
                  Evidence,
                  <br />
                  attached.
                </strong>
                <i></i>
                <i></i>
                <em>SOURCE · PAGE 1</em>
              </div>
              <div className="evidence-leaf leaf-records" aria-hidden="true">
                <span>02 / PAYMENT RECORDS</span>
                <strong>
                  Records
                  <br />
                  before assumptions.
                </strong>
                <div>
                  <b>TXN-A</b>
                  <small>Original</small>
                </div>
                <div>
                  <b>TXN-B</b>
                  <small>Review candidate</small>
                </div>
              </div>
              <div className="dossier-under"></div>
              <div className="dossier">
                <div className="dossier-top">
                  <span>◈   TRACEOPS</span>
                  <span className="dossier-tab">CASE FILE</span>
                </div>
                <div className="dossier-category">
                  PAYMENT OPERATIONS <span>DEMO-042</span>
                </div>
                <h2>
                  Two charges.
                  <br />
                  One clear picture.
                </h2>
                <div className="object-finding">
                  <span className="check">✓</span>
                  <span>
                    Matching records identified
                    <small>Same purchase. Same amount.</small>
                  </span>
                </div>
                <div className="object-transactions">
                  <div>
                    <span className="transaction-token">A</span>
                    <span>
                      Original charge<small>TXN-DEMO-A</small>
                    </span>
                    <strong>
                      12,000 <small>PKR</small>
                    </strong>
                  </div>
                  <div>
                    <span className="transaction-token">B</span>
                    <span>
                      Later matching charge<small>TXN-DEMO-B</small>
                    </span>
                    <strong>
                      12,000 <small>PKR</small>
                    </strong>
                  </div>
                </div>
                <div className="object-source-row">
                  <span>▤   Policy</span>
                  <span>◎   Records</span>
                  <span>◷   Context</span>
                </div>
                <div className="object-approval">
                  <span className="approval-lock">⌁</span>
                  <span>
                    Ready for human review<small>No action executed</small>
                  </span>
                  <span>↗</span>
                </div>
                <div className="dossier-bottom">
                  SYNTHETIC INVESTIGATION <span>INTERNAL-LEDGER DEMO</span>
                </div>
              </div>
              <div className="floating-tag tag-source">
                <span>↗</span>
                <div>
                  Every finding.<small>A source you can inspect.</small>
                </div>
              </div>
              <div className="floating-tag tag-human">
                <span>◎</span>
                <div>
                  AI investigates.<small>You authorize the action.</small>
                </div>
              </div>
            </div>
            <div className="hero-aside">
              <span className="eyebrow">
                BUILT FOR THE MOMENT
                <br />
                CONTEXT MATTERS.
              </span>
              <p>
                Company knowledge.
                <br />
                Operational records.
                <br />
                One accountable workflow.
              </p>
            </div>
            <div className="hero-lower">
              <div>
                <p>
                  TraceOps helps operations teams investigate customer incidents with AI.
                  Review evidence from company documents and records, then approve sensitive actions before execution.
                </p>
                <AppLink prefetch={false} className="primary" href="/app">
                  Explore the product <span>↗</span>
                </AppLink>
              </div>
              <a
                href="#workflow"
                className="scroll-cue"
                onClick={() => setMenuOpen(false)}
              >
                <span>↓</span> SCROLL TO INVESTIGATE
              </a>
              <div className="hero-caption">
                PRODUCT WALKTHROUGH
                <br />
                Synthetic records · No live actions
              </div>
            </div>
          </section>
        </div>
        <section className="stack-band">
          <span>THE SYSTEM BEHIND THE DECISION</span>
          <div>
            FastAPI <i>+</i> LangGraph <i>+</i> Qdrant <i>+</i> Inngest <i>+</i>{" "}
            MCP <i>+</i> n8n
          </div>
        </section>
        <section className="intro-section">
          <span className="eyebrow">01 / THE PRODUCT</span>
          <div>
            <h2>
              Every incident has a story.
              <br />
              <span className="serif">Give your team the whole picture.</span>
            </h2>
            <p>
              TraceOps is an AI-assisted incident operations platform. It brings
              together company documents, customer records, operational tools,
              and historical investigations—then pauses for human approval when
              an action is sensitive.
            </p>
          </div>
          <div className="intro-bottom">
            <div className="process-step">
              <span className="process-number">01</span>
              <div className="process-icon">◎</div>
              <h3>Investigate with context</h3>
              <p>Bring knowledge and operational records into the same case.</p>
              <span className="process-connector" aria-hidden="true">
                →
              </span>
            </div>
            <div className="process-step">
              <span className="process-number">02</span>
              <div className="process-icon">▤</div>
              <h3>Review the evidence</h3>
              <p>Trace the finding to a source, a record, or a tool result.</p>
              <span className="process-connector" aria-hidden="true">
                →
              </span>
            </div>
            <div className="process-step">
              <span className="process-number">03</span>
              <div className="process-icon">✓</div>
              <h3>Authorize with confidence</h3>
              <p>Keep sensitive actions with an authorized human reviewer.</p>
            </div>
          </div>
        </section>
        <section className="workflow" id="workflow">
          <div className="section-top">
            <span className="eyebrow">02 / FOLLOW THE INVESTIGATION</span>
            <span className="demo-pill">REVIEWER PREVIEW · SYNTHETIC DATA</span>
          </div>
          <div className="workflow-heading">
            <h2>
              Open the case.
              <br />
              <span className="serif">Inspect every conclusion.</span>
            </h2>
            <p>
              Three perspectives on one report. Switch between the
              investigation, supporting evidence, and human decision.
            </p>
          </div>
          <InvestigationDemo />
        </section>
        <section className="intelligence-section" id="intelligence">
          <div className="section-top">
            <span className="eyebrow">03 / THE INTELLIGENCE LAYER</span>
            <span>CONTEXT BEFORE CONCLUSIONS</span>
          </div>
          <div className="intelligence-heading">
            <h2>
              More than an answer.
              <br />
              <span className="serif">A reason to trust it.</span>
            </h2>
            <p>
              Different sources play different roles. TraceOps keeps their
              responsibilities visible.
            </p>
          </div>
          <div className="intelligence-grid">
            <article className="knowledge-feature">
              <span className="index">01 / COMPANY KNOWLEDGE</span>
              <div className="document-art" aria-hidden="true">
                <div className="doc-back"></div>
                <div className="doc-sheet">
                  <div className="doc-mast">
                    <span>◈</span> KNOWLEDGE / POLICY
                  </div>
                  <b>
                    Duplicate payment
                    <br />
                    review procedure
                  </b>
                  <div className="doc-rule"></div>
                  <i></i>
                  <i></i>
                  <mark>
                    <span>01</span> Verify both payment records.
                  </mark>
                  <i></i>
                  <i></i>
                  <div className="doc-page">
                    OPERATIONS HANDBOOK <span>01 / 08</span>
                  </div>
                </div>
                <div className="doc-search">
                  <span>⌕</span> Find the source behind the answer <b>↗</b>
                </div>
                <span className="document-label">CITED PASSAGE ↗</span>
              </div>
              <h3>
                Find the passage.
                <br />
                Follow the evidence.
              </h3>
              <p>
                Turn uploaded documents into searchable company knowledge. Ask
                questions, inspect retrieved passages, and follow citations to
                their source. Semantic retrieval and reranking help surface
                relevant evidence.
              </p>
              <AppLink prefetch={false} className="text-link" href="/app/knowledge">
                <span>Explore Knowledge</span>
                <span className="action-arrow" aria-hidden="true">
                  ↗
                </span>
              </AppLink>
            </article>
            <article>
              <span className="index">02 / OPERATIONAL TOOLS</span>
              <div className="tool-art" aria-hidden="true">
                <div className="tool-context">
                  <span className="customer-monogram">MC</span>
                  <span>
                    Customer context<small>Organization-scoped records</small>
                  </span>
                  <b>◎</b>
                </div>
                <div className="tool-ledger">
                  <div className="ledger-label">
                    PAYMENT RECORDS <span>SYNTHETIC</span>
                  </div>
                  <div className="ledger-row">
                    <span className="ledger-symbol">A</span>
                    <span>
                      Original charge<small>TXN-DEMO-A</small>
                    </span>
                    <b>
                      12,000 <small>PKR</small>
                    </b>
                  </div>
                  <div className="ledger-row">
                    <span className="ledger-symbol">B</span>
                    <span>
                      Later charge<small>TXN-DEMO-B</small>
                    </span>
                    <b>
                      12,000 <small>PKR</small>
                    </b>
                  </div>
                  <div className="ledger-match">
                    <span>⌁</span> Matching purchase &amp; instrument
                  </div>
                </div>
                <div className="tool-bottom">
                  <span>READ RECORDS</span>
                  <i></i>
                  <span>VERIFY CONTEXT</span>
                </div>
              </div>
              <h3>
                The records behind
                <br />
                the recommendation.
              </h3>
              <p>
                Organization-scoped tools inspect customers, orders, and
                transactions. Duplicate-payment checks use operational rules
                alongside the AI investigation.
              </p>
              <AppLink prefetch={false} className="text-link" href="/app/operations">
                <span>Inspect Operations</span>
                <span className="action-arrow" aria-hidden="true">
                  ↗
                </span>
              </AppLink>
            </article>
            <article className="memory-feature">
              <span className="index">03 / INCIDENT MEMORY</span>
              <div className="memory-art" aria-hidden="true">
                <svg viewBox="0 0 360 245" className="memory-connections">
                  <circle cx="180" cy="120" r="78"></circle>
                  <circle cx="180" cy="120" r="108"></circle>
                  <path d="M65 48L180 120L297 58M180 120L275 204M180 120L77 199"></path>
                </svg>
                <span className="memory-satellite memory-past">
                  <i>◷</i> Prior case
                </span>
                <span className="memory-satellite memory-policy">
                  <i>▤</i> Resolution
                </span>
                <div className="memory-center">
                  <span>◈</span>
                  <strong>Current case</strong>
                  <small>Context, connected.</small>
                </div>
                <span className="memory-satellite memory-summary">
                  <i>⌁</i> Summary
                </span>
                <div className="memory-footnote">
                  HISTORICAL CONTEXT · NOT CURRENT PROOF
                </div>
              </div>
              <h3>
                Learn from the past.
                <br />
                Verify the present.
              </h3>
              <p>
                Retrieve previous investigation summaries and recorded
                resolutions. Historical similarity supplies context; it does not
                establish current facts or external payment execution.
              </p>
              <AppLink prefetch={false} className="text-link" href="/app/memory">
                <span>Explore Incident Memory</span>
                <span className="action-arrow" aria-hidden="true">
                  ↗
                </span>
              </AppLink>
            </article>
          </div>
        </section>
        <section className="human-section">
          <div className="human-copy">
            <span className="eyebrow">04 / HUMAN IN THE LOOP</span>
            <h2>
              Intelligence can propose.
              <br />
              <span className="serif">Authority stays human.</span>
            </h2>
            <p>
              Sensitive actions pause for an authorized reviewer. Inspect the
              proposal, its reason, and the transaction before recording a
              decision.
            </p>
            <div className="human-states">
              <span>Pending</span>
              <i>→</i>
              <span>Approved</span>
              <i>→</i>
              <span>Executed</span>
            </div>
            <p className="subtle">
              Approval and execution are separate states. Refund demonstrations
              use a simulated internal ledger.
            </p>
            <AppLink prefetch={false} className="primary" href="/app/approvals">
              See the approval workspace <span>↗</span>
            </AppLink>
          </div>
          <div className="approval-art">
            <div className="approval-stamp">
              HUMAN
              <br />
              REVIEW
            </div>
            <span className="eyebrow">PROPOSED ACTION / SYNTHETIC</span>
            <h3>
              One refund.
              <br />
              The right transaction.
            </h3>
            <div className="approval-value">
              12,000.00 <span>PKR</span>
            </div>
            <div className="approval-fields">
              <p>
                Transaction <strong>TXN-DEMO-B</strong>
              </p>
              <p>
                Reason <strong>Later matching charge</strong>
              </p>
              <p>
                Execution <strong>Not started</strong>
              </p>
            </div>
            <div className="approval-footer">
              ◎   Awaiting an authorized reviewer
            </div>
          </div>
        </section>
        <section className="connections" id="connections">
          <div className="section-top">
            <span className="eyebrow">05 / MODEL CONTEXT PROTOCOL</span>
            <span>YOUR TOOLS, BEYOND THE DASHBOARD</span>
          </div>
          <div className="connection-layout">
            <div>
              <h2>
                Bring your AI.
                <br />
                <span className="serif">Give it the context.</span>
              </h2>
              <p>
                Authorized external AI applications can use TraceOps&#x27;s MCP
                tools to search project knowledge, explore incidents, and
                inspect customer, order, and payment records.
              </p>
              <p>
                Authentication, organization scope, and role requirements govern
                access. Application identity and the underlying AI model are
                distinct.
              </p>
              <AppLink prefetch={false} className="light-button" href="/app/mcp">
                Explore MCP Connections <span>↗</span>
              </AppLink>
            </div>
            <div className="connection-board">
              <div className="connection-row">
                <span className="node-icon">⌘</span>
                <span>
                  Authorized AI application
                  <small>Client-specific setup · Authenticated access</small>
                </span>
              </div>
              <div className="connector-line"></div>
              <div className="connection-row central">
                <span className="node-icon">◈</span>
                <span>
                  TraceOps MCP server
                  <small>Organization-scoped operational tools</small>
                  <small className="board-tag">
                    CAPABILITY MAP · NOT LIVE CONNECTION STATUS
                  </small>
                </span>
              </div>
              <div className="tool-chips">
                <span>Incidents</span>
                <span>Project knowledge</span>
                <span>Customers</span>
                <span>Orders &amp; payments</span>
                <span>Incident memory</span>
              </div>
              <div className="mcp-foot">
                SETUP GUIDES <span>TOOL CATALOG</span> ACCESS REQUIREMENTS
              </div>
            </div>
          </div>
        </section>
        <section className="automation-section" id="automations">
          <div className="section-top">
            <span className="eyebrow">
              AUTOMATION / BEYOND THE INVESTIGATION
            </span>
            <span>CONNECTED FOLLOW-THROUGH</span>
          </div>
          <div className="automation-heading">
            <h2>
              A clear decision.
              <br />
              <span className="serif">A connected next step.</span>
            </h2>
            <p>
              Investigation is one part of the job. TraceOps sends operational
              events to n8n workflows so your team can coordinate
              acknowledgement, escalation, and recovery follow-up.
            </p>
          </div>
          <AutomationDemo />
          <WorkflowGallery />
        </section>
        <section className="resilience-section">
          <div className="section-top">
            <span className="eyebrow">06 / DESIGNED FOR THE IN-BETWEEN</span>
            <span>FAILURES SHOULD HAVE A NEXT STEP</span>
          </div>
          <div className="resilience-layout">
            <div>
              <h2>
                Work continues.
                <br />
                <span className="serif">Even when a link breaks.</span>
              </h2>
              <p>
                Investigations run in the background. Automation deliveries have
                their own durable records. An unavailable n8n endpoint should
                not erase a completed investigation.
              </p>
              <AppLink prefetch={false} className="text-link" href="/app/jobs">
                <span>Explore Jobs &amp; Recovery</span>
                <span className="action-arrow" aria-hidden="true">
                  ↗
                </span>
              </AppLink>
            </div>
            <div className="recovery-art">
              <div className="recovery-row">
                <span className="status-dot"></span>
                <strong>Investigation</strong>
                <span>Completed</span>
              </div>
              <div className="recovery-row retry">
                <span className="status-dot"></span>
                <strong>Automation delivery</strong>
                <span>Retry scheduled</span>
              </div>
              <div className="recovery-path">
                <span>01 · Preserve delivery</span>
                <span>02 · Retry with controls</span>
                <span>03 · Record outcome</span>
              </div>
              <p>
                Illustrative states. Delivery to n8n is separate from downstream
                notification completion.
              </p>
            </div>
          </div>
          <div className="resilience-features">
            <article>
              <div
                className="reliability-illustration retry-illustration"
                aria-hidden="true"
              >
                <svg viewBox="0 0 240 85">
                  <path
                    className="retry-track"
                    d="M24 50H90C120 50 110 16 140 16H210"
                  ></path>
                  <path
                    className="retry-track second-track"
                    d="M90 50C120 50 110 74 140 74H210"
                  ></path>
                  <circle cx="24" cy="50" r="5"></circle>
                  <circle cx="90" cy="50" r="5"></circle>
                  <circle cx="140" cy="16" r="5"></circle>
                  <circle cx="210" cy="16" r="5"></circle>
                </svg>
                <span className="reliability-label">
                  FAILURE → NEXT VALID ATTEMPT
                </span>
              </div>
              <div className="reliability-copy">
                <span className="reliability-index">01 / RETRY</span>
                <h3>
                  Failure is a state.
                  <br />
                  Not the end of the case.
                </h3>
                <p>
                  Retry eligible failed investigations through a controlled
                  path, with the job identity and previous work in view.
                </p>
              </div>
            </article>
            <article>
              <div
                className="reliability-illustration checkpoint-illustration"
                aria-hidden="true"
              >
                <span className="checkpoint-sheet sheet-one"></span>
                <span className="checkpoint-sheet sheet-two"></span>
                <span className="checkpoint-sheet sheet-three">
                  <i>◷</i>
                  <b>SAVED STATE</b>
                  <small>Resume with context</small>
                </span>
              </div>
              <div className="reliability-copy">
                <span className="reliability-index">02 / CHECKPOINT</span>
                <h3>
                  A pause.
                  <br />
                  With a way forward.
                </h3>
                <p>
                  Saved workflow state and approval recovery help work continue
                  across interruptions. Inspect attempts and recovery status.
                </p>
              </div>
            </article>
            <article>
              <div
                className="reliability-illustration delivery-illustration"
                aria-hidden="true"
              >
                <div>
                  <span>◈</span>
                  <i></i>
                  <span>↗</span>
                </div>
                <p>
                  <b>EVENT</b>
                  <span>RECORDED DELIVERY</span>
                  <b>n8n</b>
                </p>
                <span className="delivery-note">
                  Delivery and downstream outcomes stay distinct.
                </span>
              </div>
              <div className="reliability-copy">
                <span className="reliability-index">03 / DELIVERY</span>
                <h3>
                  Follow the handoff.
                  <br />
                  See what happened.
                </h3>
                <p>
                  Inspect delivery attempts, next retries, errors, and terminal
                  failures without losing the investigation result.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="platform-section">
          <div className="platform-title">
            <div>
              <span className="eyebrow">07 / THE COMPLETE WORKSPACE</span>
              <h2>
                One connected workspace.
                <br />
                <span className="serif">Every part of the work.</span>
              </h2>
            </div>
            <p>
              Move from the question to the evidence, the decision, and the
              follow-through. Explore each part of the product preview.
            </p>
          </div>
          <div className="platform-list">
            <AppLink prefetch={false} className="workspace-tile wide" href="/app/incidents">
              <span className="tile-number">01</span>
              <span className="tile-icon" aria-hidden="true">
                ◎
              </span>
              <strong>Incidents &amp; evidence</strong>
              <small>The case, from first report to grounded findings.</small>
              <span className="tile-tag">REPORT → INVESTIGATE → REVIEW</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
              <div className="tile-case-preview" aria-hidden="true">
                <span>DEMO-042</span>
                <div>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <em>Evidence attached</em>
              </div>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/approvals">
              <span className="tile-number">02</span>
              <span className="tile-icon" aria-hidden="true">
                ✓
              </span>
              <strong>Approvals</strong>
              <small>Sensitive proposals. Deliberate decisions.</small>
              <span className="tile-tag">HUMAN OVERSIGHT</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/knowledge">
              <span className="tile-number">03</span>
              <span className="tile-icon" aria-hidden="true">
                ▤
              </span>
              <strong>Knowledge &amp; memory</strong>
              <small>Documents, cited answers, historical context.</small>
              <span className="tile-tag">CONTEXT CONNECTED</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/mcp">
              <span className="tile-number">04</span>
              <span className="tile-icon" aria-hidden="true">
                ⌘
              </span>
              <strong>MCP Connections</strong>
              <small>
                Your operational tools in an authorized AI workspace.
              </small>
              <span className="tile-tag">SCOPED TOOL ACCESS</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/automations">
              <span className="tile-number">05</span>
              <span className="tile-icon" aria-hidden="true">
                ↗
              </span>
              <strong>Automations</strong>
              <small>Operational events with tracked follow-through.</small>
              <span className="tile-tag">DURABLE DELIVERY</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/jobs">
              <span className="tile-number">06</span>
              <span className="tile-icon" aria-hidden="true">
                ↻
              </span>
              <strong>Jobs &amp; recovery</strong>
              <small>Processing, retries, and approval recovery.</small>
              <span className="tile-tag">LONG-RUNNING WORK</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
            <AppLink prefetch={false} className="workspace-tile " href="/app/quality">
              <span className="tile-number">07</span>
              <span className="tile-icon" aria-hidden="true">
                ◇
              </span>
              <strong>Quality &amp; system</strong>
              <small>Evaluation reports, readiness, and architecture.</small>
              <span className="tile-tag">OPEN TO INSPECTION</span>
              <b className="tile-arrow" aria-hidden="true">
                ↗
              </b>
            </AppLink>
          </div>
        </section>
        <section className="trust-section">
          <div>
            <span className="eyebrow">CONTROL / BUILT INTO THE WORKFLOW</span>
            <h2>
              The right context.
              <br />
              <span className="serif">The right people.</span>
            </h2>
            <p>
              Keep customer records scoped to the organization. Match sensitive
              decisions to authorized roles. Make the reasoning visible before
              an action is taken.
            </p>
            <AppLink prefetch={false} className="text-link" href="/app/settings">
              <span>Explore workspace permissions</span>
              <span className="action-arrow" aria-hidden="true">
                ↗
              </span>
            </AppLink>
            <div className="access-visual" aria-hidden="true">
              <div className="access-top">
                <span>◈   WORKSPACE BOUNDARY</span>
                <span>⌁</span>
              </div>
              <div className="access-records">
                <span>Incidents</span>
                <span>Customers</span>
                <span>Knowledge</span>
              </div>
              <div className="access-divider">
                <i></i>
                <span>ROLE-BASED ACCESS</span>
                <i></i>
              </div>
              <div className="access-roles">
                <span>Owner</span>
                <span>Admin</span>
                <span>Operator</span>
                <span>Reviewer</span>
                <span>Viewer</span>
              </div>
              <div className="access-foot">
                <span>◎</span> Backend authorization remains authoritative.
              </div>
            </div>
          </div>
          <div className="trust-features">
            <article>
              <span>01 / ORGANIZATION SCOPE</span>
              <h3>Your workspace has boundaries.</h3>
              <p>
                Tenant-scoped access applies to incidents, operational records,
                and organization knowledge.
              </p>
            </article>
            <article>
              <span>02 / ROLE-BASED ACCESS</span>
              <h3>Different responsibilities. Clear permissions.</h3>
              <p>
                Owner, administrator, operator, reviewer, and viewer roles
                define permitted work. Backend checks remain authoritative.
              </p>
            </article>
            <article>
              <span>03 / TRACEABLE OUTCOMES</span>
              <h3>Inspect how the work progressed.</h3>
              <p>
                Job states, approval decisions, execution timestamps, and
                delivery records make operational outcomes reviewable.
              </p>
            </article>
          </div>
        </section>
        <section className="engineering" id="engineering">
          <div>
            <span className="eyebrow">08 / UNDER THE HOOD</span>
            <h2>
              Built to work.
              <br />
              <span className="serif">Open to inspection.</span>
            </h2>
            <p className="engineering-intro">
              The interface is the entry point. The engineering underneath makes
              the workflow accountable.
            </p>
            <a
              className="text-link"
              href="https://github.com/Zebishah/ops-pilot"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect the backend repository ↗
            </a>
            <div className="architecture-exhibit" aria-hidden="true">
              <div className="arch-head">
                <span>SYSTEM MAP</span>
                <span>CAPABILITIES / NOT LIVE STATUS</span>
              </div>
              <div className="arch-row arch-entry">
                <span>Workspace</span>
                <span>MCP clients</span>
              </div>
              <div className="arch-connector">
                <span>↓</span>
                <span>↓</span>
              </div>
              <div className="arch-core">
                <b>◈</b>
                <div>
                  FastAPI + LangGraph
                  <small>Access control · Investigation · Checkpoints</small>
                </div>
              </div>
              <div className="arch-branches">
                <i></i>
                <i></i>
                <i></i>
              </div>
              <div className="arch-row arch-data">
                <span>
                  PostgreSQL<small>Records</small>
                </span>
                <span>
                  Qdrant<small>Retrieval</small>
                </span>
                <span>
                  Redis<small>Cache &amp; control</small>
                </span>
              </div>
              <div className="arch-foot">
                <span>Inngest / background work</span>
                <span>n8n / automation</span>
              </div>
            </div>
          </div>
          <div className="engineering-list">
            <details open>
              <summary>
                Retrieval &amp; grounded outputs <span>01</span>
              </summary>
              <p>
                Document processing, embeddings, Qdrant retrieval, reranking,
                and citation validation connect findings to available evidence.
              </p>
            </details>
            <details>
              <summary>
                Durable execution &amp; recovery <span>02</span>
              </summary>
              <p>
                LangGraph checkpoints, Inngest background work, controlled
                retries, durable delivery records, and approval recovery support
                asynchronous workflows.
              </p>
            </details>
            <details>
              <summary>
                Tenant isolation &amp; access control <span>03</span>
              </summary>
              <p>
                Organization-scoped access and role checks protect operational
                records. Sensitive proposals pause for an authorized reviewer.
              </p>
            </details>
            <details>
              <summary>
                Six evaluation areas <span>04</span>
              </summary>
              <p>
                Classification, retrieval, recommendation groundedness, tool
                selection, duplicate-payment detection, and human-approval
                safety. Actual reports belong in the quality workspace; no pass
                rate is invented here.
              </p>
            </details>
            <details>
              <summary>
                Dependency readiness <span>05</span>
              </summary>
              <p>
                The readiness endpoint checks PostgreSQL, Redis, and Qdrant.
                Those checks do not independently establish availability of
                every external AI or automation provider.
              </p>
            </details>
          </div>
        </section>
        <section className="faq-section">
          <div>
            <span className="eyebrow">09 / BEFORE YOU STEP INSIDE</span>
            <h2>
              The useful
              <br />
              <span className="serif">questions.</span>
            </h2>
          </div>
          <div className="engineering-list">
            <details>
              <summary>
                Does TraceOps automatically issue refunds? <span>+</span>
              </summary>
              <p>
                No. Sensitive proposals require human approval. The current
                refund demonstration records a simulated action in the internal
                ledger; it does not demonstrate real provider money movement.
              </p>
            </details>
            <details>
              <summary>
                What happens when information is missing? <span>+</span>
              </summary>
              <p>
                The workflow requests customer or transaction details instead of
                assuming that an action is justified. Missing context is shown
                as a valid investigation outcome.
              </p>
            </details>
            <details>
              <summary>
                How is incident memory used? <span>+</span>
              </summary>
              <p>
                Previous summaries and resolutions inform the investigation.
                They remain historical context and cannot independently verify
                the current incident.
              </p>
            </details>
            <details>
              <summary>
                How does the product demonstration work? <span>+</span>
              </summary>
              <p>
                The landing-page walkthrough uses synthetic records. The
                authenticated workspace connects to the TraceOps backend; your
                organization membership controls access and available actions.
              </p>
            </details>
            <details>
              <summary>
                Is n8n always online? <span>+</span>
              </summary>
              <p>
                The demonstration uses laptop-hosted n8n during available demo
                sessions. Backend delivery records support retries when that
                endpoint is unavailable.
              </p>
            </details>
          </div>
        </section>
        <section className="closing">
          <span className="eyebrow">
            THE NEXT INCIDENT DESERVES A CLEARER ANSWER.
          </span>
          <h2>
            See the whole picture.
            <br />
            <span className="serif">Then make the call.</span>
          </h2>
          <AppLink prefetch={false} className="primary" href="/app">
            Step inside TraceOps <span>↗</span>
          </AppLink>
          <p>Sign in to investigate with your organization’s records.</p>
        </section>
      </main>
      <footer className="landing-footer">
        <a className="brand" href="#" onClick={() => setMenuOpen(false)}>
          <span className="mark">◈</span> TraceOps
        </a>
        <p>
          AI-assisted incident intelligence.
          <br />
          Evidence, oversight, and a way forward.
        </p>
        <div className="footer-links">
          <a href="#automations" onClick={() => setMenuOpen(false)}>
            Automations
          </a>
          <a href="#connections" onClick={() => setMenuOpen(false)}>
            MCP
          </a>
          <a href="#engineering" onClick={() => setMenuOpen(false)}>
            Engineering
          </a>
          <a
            href="https://github.com/Zebishah/ops-pilot"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>
        <span>
          INCIDENT INTELLIGENCE
          <br />
          Synthetic records · Simulated refunds
        </span>
      </footer>
    </>
  );
}
