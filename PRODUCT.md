# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary user is the medical representative working in the field. Representatives use Reflex 360 to manage their client portfolio, plan and register visits, track cycle-based contact goals, create follow-ups, and review progress throughout a work cycle.

Supervisors are an important secondary user group. Their role is monitoring and approval rather than executing the representative's daily workflow. They review team performance and representative activity, and approve or reject controlled requests.

## Product Purpose

Reflex 360 is a pharmaceutical field-force CRM and execution platform. It connects the representative's complete field workflow and gives supervisors the oversight and controls needed to manage execution.

Success means representatives can move efficiently from portfolio and cycle planning through visit execution, follow-up, and progress review, while supervisors can monitor the team and handle controlled approvals without disrupting that workflow.

## Positioning

Reflex 360 connects the complete pharmaceutical field workflow rather than functioning only as a completed-visit tracker. It brings client portfolio management, cycle-based contact goals and coverage, scheduling, visit registration, follow-up, reporting, controlled data-change requests, supervisory approvals, and performance history into one operational system.

## Operating Context

The product is used during pharmaceutical field-force work cycles. Representatives work from assigned client portfolios and contact goals, organize scheduled activity, register completed visits, capture objectives and post-visit reports, create follow-ups, and review current and historical progress. Supervisors observe representative and team activity and process controlled requests.

All visible interface copy and business terminology is in Spanish. Existing prototype screens, components, terminology, workflows, and rules are the source of truth for future interface work.

## Capabilities and Constraints

- Client portfolio management.
- Cycle-based contact goals and coverage.
- Visit scheduling.
- Visit registration and follow-up.
- Objectives and post-visit reports.
- Requests for controlled data changes.
- Supervisor monitoring and approvals.
- Performance history by cycle.
- Existing business workflows and rules must remain unchanged during redesign or refinement.
- No new product functionality should be inferred from visual or interaction work.
- The current prototype is desktop-first but must remain technically responsive.

## Brand Commitments

- Product name: Reflex 360.
- The interface must feel professional, trustworthy, clear, and operational.
- It must not resemble a generic SaaS dashboard or a marketing landing page.
- The validated visual direction is a light theme using Poppins and `#007bb9` as the primary brand color.
- Future work should prioritize hierarchy, readability, fast scanning, and efficient use of space.
- Avoid excessive cards, nested cards, decorative gradients, unnecessary animations, and visual noise.

## Evidence on Hand

- The existing HTML screens in `index.html` and `pages/` contain the current product structure, Spanish terminology, roles, and workflows.
- The styles in `styles/`, including `styles/tokens.css`, contain the incumbent visual tokens and implementation.
- The JavaScript in `scripts/` contains current prototype behavior, navigation, workflows, and representative mock data.
- The prototype includes representative and supervisor flows and is the implementation evidence for future design work.
- No external customer claims, testimonials, benchmarks, compliance certifications, or production deployment claims have been provided; future work must not fabricate them.

## Product Principles

1. Support the representative's complete field workflow as one connected operational experience.
2. Make current priorities, progress, and required actions quick to scan and understand.
3. Preserve validated pharmaceutical business terminology, workflows, and supervisory controls.
4. Use space, hierarchy, and interaction patterns efficiently for sustained desktop work while retaining responsive behavior.
5. Communicate status and outcomes clearly through more than color alone.

## Accessibility & Inclusion

- Status must not be communicated through color alone.
- All workflows should support keyboard interaction.
- Interactive elements must have clearly visible focus states.
- Responsive behavior must preserve usability beyond the desktop-first layout.
