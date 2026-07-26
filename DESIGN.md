---
name: Reflex 360
description: A compact, operational interface system for pharmaceutical field-force execution and supervision.
colors:
  primary: "#007bb9"
  primary-strong: "#006194"
  primary-soft: "#e0f2fe"
  focus: "#0284c7"
  canvas: "#f7f9ff"
  surface: "#ffffff"
  surface-muted: "#e6e8ea"
  surface-subtle: "#f9fbfc"
  border: "#e2e8f0"
  border-strong: "#bdc9c6"
  text: "#181c20"
  text-muted: "#3f4850"
  text-subtle: "#707881"
  success: "#167a45"
  success-soft: "#e9f6ee"
  warning: "#aa6900"
  warning-soft: "#fff5dd"
  danger: "#bf3434"
  danger-soft: "#fff0ef"
  info: "#2563b8"
  info-soft: "#edf5ff"
  avatar-bg: "#dceef9"
  avatar-text: "#006194"
typography:
  display:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0"
  headline:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0"
  title:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  label:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  caption:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  eyebrow:
    fontFamily: "Poppins, 'Segoe UI', Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "999px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.25rem"
  6: "1.5rem"
  8: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.5rem"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.5rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.5rem"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
  nav-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "2.75rem"
  status-badge:
    typography: "{typography.eyebrow}"
    rounded: "{rounded.full}"
    padding: "0.125rem 0.5rem"
    height: "1.5rem"
  avatar:
    backgroundColor: "{colors.avatar-bg}"
    textColor: "{colors.avatar-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    size: "2rem"
---

# Design System: Reflex 360

## Overview

Reflex 360 currently implements a light-first, compact operational interface for two related work contexts: the daily workflow of a **Visitador médico** and the monitoring and approval workflow of a **Supervisor**. Its dominant character comes from a pale blue-gray canvas, white work surfaces, restrained borders, a single blue brand/action accent, dense data layouts, and Poppins throughout. The interface is an application shell rather than a marketing surface.

No named creative metaphor or formal visual doctrine is encoded in the implementation. The confirmed product language—professional, trustworthy, clear, and operational—is consistent with the shared foundation, but should not be treated as evidence for visual patterns that the code does not contain.

The implementation has four evidence levels:

1. **Established conventions:** the custom properties in `styles/tokens.css`, global type and focus behavior in `styles/base.css`, the application shell in `styles/layout.css`, and primitives in `styles/components.css` are reused broadly.
2. **Inconsistent or duplicated implementation:** several shared selectors are redefined in page styles, stylesheet bundles differ by page, some referenced tokens and variants do not exist, and multiple responsive rules compete at the same breakpoint.
3. **One-off page-specific styles:** the role selector, dashboard cardex, client workspace, calendar, report tiles, assistant widget, team table, and request review layouts are implemented for particular surfaces and are not automatically global components.
4. **Accessibility and responsive gaps:** the strongest pages include skip links, landmarks, explicit labels, and state attributes, but this coverage is not consistent across the prototype.

**Key Characteristics:**

- Desktop-first application shell with a collapsible fixed sidebar and sticky top bar.
- Compact 4px-based spacing rhythm with 6–8px surface corners.
- Blue for brand, active navigation, primary actions, progress, and informational emphasis.
- White and subtly tinted surfaces separated mainly by borders, with shallow shadows used sparingly.
- Dense tables, lists, filters, badges, tabs, and segmented controls optimized for operational scanning.
- Shared visual language across representative and supervisor roles, with supervisor context signaled through navigation scope, read-only messaging, and approval controls.
- Spanish interface terminology throughout the visible product.

## Colors

The default palette is a restrained cool-neutral system with one saturated blue accent and semantic green, amber, red, and blue status pairs. The frontmatter records the default light values from `styles/tokens.css` and is the normative palette for the current validated light direction.

### Primary

- **Operational Blue:** drives primary buttons, active navigation, progress bars, selected controls, icons, and the brand mark.
- **Deep Operational Blue:** is the hover/strong-text counterpart used for links, emphasized values, and secondary-button text.
- **Pale Operational Blue:** provides selected, hover, schedule, and informational backgrounds without introducing a second accent.
- **Focus Blue:** supplies the shared three-pixel translucent focus outline.

### Neutral

- **Cool Canvas:** is the page background behind the shell and access card.
- **White Surface:** is the base for panels, fields, navigation, dialogs, and controls.
- **Muted Surface:** supports hover states, disabled fields, table heads, inactive frequency states, and quiet grouping.
- **Subtle Surface:** provides low-contrast section, toolbar, and row-hover separation.
- **Border / Strong Border:** separate panels and rows and define field boundaries; the strong border is reserved mainly for controls.
- **Primary / Muted / Subtle Text:** form a three-level text hierarchy for content, supporting copy, and tertiary metadata.

### Semantic Status

- **Success:** green foreground and pale green background for completed or approved states.
- **Warning:** amber foreground and pale amber background for pending or high-priority states.
- **Danger:** red foreground and pale red background for overdue, rejected, or destructive states.
- **Information:** blue foreground and pale blue background for neutral informational state, cycle metadata, and supervision context.
- Status badges consistently include visible Spanish text such as **Pendiente**, **Aprobada**, **Rechazada**, **Urgente**, **Alta**, **Normal**, **Sí**, or **No**; color is usually supplementary rather than the only signal.

### Implemented Dark Variant

`scripts/navigation.js` injects a theme toggle into every application top bar, and `html[data-theme='dark']` overrides the shared tokens. The implemented dark values are: primary `#38bdf8`, primary strong/focus `#7dd3fc`, primary soft `#12344a`, canvas `#080d12`, surface `#10161c`, muted surface `#1b252e`, subtle surface `#141b21`, border `#202c35`, strong border `#415360`, primary text `#f4f8fb`, muted text `#c1ccd5`, subtle text `#93a2af`, success `#57c783`/`#193c2b`, warning `#f6be55`/`#4b3717`, danger `#ff7777`/`#4c2527`, information `#76aef8`/`#1b3658`, and avatar `#8ed9ff` on `#24465c`.

This dark variant is real code, but the product record confirms the light theme as the validated visual direction. It should therefore be documented as an implemented optional mode, not elevated into a new brand requirement.

### Inconsistencies and One-Off Values

- White text is repeatedly written as the literal `#fff` instead of a shared on-accent token.
- Client profile frequency tickets use one-off success colors (`#e8f5ec` and `#237b4b`) rather than the shared success pair.
- Modal and mobile-scrim overlays use two different dark translucent literals (`rgba(28, 38, 52, 0.42)` and `rgba(23, 32, 42, 0.42/0.38)`).
- The skeleton shimmer uses a decorative linear gradient. No other decorative gradient is established.
- The notification dot is color-only visually, while the containing alert button has an accessible name; no textual count is rendered beside the dot.

**The One Accent Rule.** The current interface relies on one brand blue; semantic colors communicate state and do not form a competing decorative palette.

## Typography

**Display Font:** Poppins, with Segoe UI, Arial, and sans-serif fallbacks.

**Body Font:** Poppins, with the same fallback stack.

**Icon Font:** the vendored Font Awesome font is used by current page markup. A Material Symbols font configuration exists on the generic navigation-icon selector, but no Material Symbols font import is present and current icons carry the Font Awesome modifier.

**Character:** Typography is compact, geometric, and utilitarian. Hierarchy depends on weight, size, muted color, and spacing rather than a display/body font contrast.

### Hierarchy

- **Display:** bold 1.75rem with 1.2 line height for page-level `h1` headings.
- **Headline:** bold 1.375rem with 1.3 line height for `h2` section headings.
- **Title:** bold 1.125rem with 1.4 line height for `h3` and compact section titles.
- **Body:** 1rem regular for default content; many dense data and supporting contexts intentionally step down to 0.875rem.
- **Label:** 0.875rem semibold for buttons, fields, navigation, links, and high-scanability controls.
- **Caption:** 0.75rem for metadata, help, profile roles, pagination, and supporting table text.
- **Eyebrow:** 0.6875rem bold, uppercase, with 0.04em tracking for cycle and section context such as **Ciclo vigente**, **Cartera asignada**, **Equipo a cargo**, and **Gestión del equipo**.

### Inconsistencies and One-Off Sizes

- The declared scale contains 0.75rem, 0.875rem, 1rem, 1.125rem, 1.375rem, and 1.75rem, but pages also use literal 0.625rem, 0.6875rem, 1.1rem, 1.5rem, 1.6rem, 1.7rem, and 2.15rem values.
- A record-card heading references `var(--text-md)`, which is undefined; the browser therefore drops that declaration.
- Base body text has no explicit global line height. Local descriptions commonly set 1.35–1.55, while many dense labels inherit the browser default.
- Both display and body font variables resolve to the same stack. There is no implemented type pairing.

**The Weight Builds Hierarchy Rule.** The existing system differentiates headings, labels, and metadata primarily through Poppins weight and size; it does not use an alternate decorative face.

## Layout

The application shell uses a fixed 16.25rem sidebar, a 4rem sticky top bar, and a full-width content frame offset by the sidebar. On wide screens the sidebar can collapse to 4.75rem; navigation text and profile copy disappear while icons remain. Main content uses 1.5rem vertical padding and 3rem horizontal padding, reducing to 1.25rem/0.75rem on narrow screens. A `90rem` content-max token exists but is not applied, so content currently expands with the viewport.

At widths below 74.99rem (matching the JavaScript shell threshold of 1199px), the sidebar becomes an off-canvas drawer with a scrim and the content frame loses its left offset. Below 47.99rem, top-bar context is reduced, main padding tightens, multi-column forms and grids generally collapse, panel padding decreases, and many headers/actions stack.

### Shared Navigation Patterns

- The representative sidebar contains **Resumen**, **Clientes**, **Programación**, **Contactos realizados**, **Solicitudes**, and **Reportes**, followed by **Mi perfil**, **Reiniciar demo**, and a JavaScript-injected **Salir de la demo** action.
- The supervisor sidebar contains **Resumen equipo** and **Solicitudes**, plus **Reiniciar demo** and the injected exit action.
- When a supervisor enters a representative portfolio, the shell exposes the representative modules plus **Volver al equipo**, retains the supervisor identity, shows a pale information banner, and applies a read-only mode that hides representative editing actions.
- Active navigation is a solid-blue rounded row with white text and icon; inactive rows are transparent with muted text and receive a quiet neutral hover background.
- The top bar consistently carries the company and current cycle. Theme, alerts, and other actions are either present in markup or injected into the shared action area.

### Content Patterns

- Page introductions use an eyebrow, `h1`, and short muted description, optionally paired with page actions.
- Dashboard and supervisor summaries use four-column KPI grids that reduce at narrower widths.
- Operational data uses CSS-grid tables with explicit column tracks, uppercase compact headers, row borders, and pagination.
- Client detail uses an identity header, two-column information/location region, a cycle summary, and a tabbed workspace.
- Access and coming-soon pages are separate centered compositions with a maximum 40rem shell and a raised white card.

### Responsive Inconsistencies and Gaps

- Breakpoint custom properties (`48rem` and `75rem`) are declared but unused; CSS repeats 47.99rem and 74.99rem literals and adds independent 900px, 640px, and 560px breakpoints.
- Dashboard KPI rules conflict at the same mobile breakpoint: the grid is first changed to one column, later to two columns. The later rule wins.
- Several obsolete dashboard selectors remain alongside the current KPI implementation, including rules for a prior primary-metric/progress-story structure.
- Dense client, team, cardex, request, contact, reminder, visit, programming, and calendar layouts use large minimum widths. Some intentionally scroll horizontally; others collapse by hiding columns or converting to stacked rows. This is not one consistent responsive table strategy.
- Different pages load different combinations of dashboard, flow, and supervision CSS. Because shared selectors such as search fields, pagination, footer, panel overflow, and modal backdrops are repeated in page styles, load order can change the effective result.

## Elevation & Depth

The default light interface combines tonal layering, one-pixel borders, and two shallow shadow levels. Most work surfaces use the smallest shadow; popovers, access cards, mobile navigation, assistant surfaces, toasts, and floating controls use the medium shadow. Dark mode deliberately removes borders or shadows from several surfaces and relies more heavily on tonal separation.

### Shadow Vocabulary

- **Low surface shadow** (`0 1px 2px rgba(23, 32, 42, 0.06)`): shared cards, panels, and selected segmented controls.
- **Floating shadow** (`0 6px 20px rgba(23, 32, 42, 0.1)`): access card, popover, mobile sidebar, assistant panel/toggle, and toast.
- **Dark low shadow** (`0 1px 2px rgba(0, 0, 0, 0.25)`): dark-mode override.
- **Dark floating shadow** (`0 8px 24px rgba(0, 0, 0, 0.32)`): dark-mode override.
- Dashboard dialogs reference `var(--shadow-lg)`, but that token is not declared; those dialogs therefore receive no shadow from that declaration.
- Modal backdrops use a dark translucent fill and a 3px backdrop blur. The sticky top bar uses a 96% surface mix and an 8px backdrop blur.

**The Border-First Rule.** At rest, ordinary operational surfaces are separated primarily by subtle borders and tonal changes; medium shadows are reserved for floating or blocking layers.

## Shapes

The implemented form language is gently squared rather than pill-heavy. Shared cards and panels use 8px corners, most controls use 6px corners, small icon and pagination controls use 4px corners, and pills use a 999px radius.

- **4px:** tooltips, small icon actions, pagination buttons, calendar appointments, and compact request actions.
- **6px:** buttons, inputs, selects, navigation rows, inline errors, modals, segmented controls, and most compact containers.
- **8px:** cards, panels, the access card, and assistant panel.
- **Full pill/circle:** avatars, badges, cycle pills, progress tracks, radio indicators, visit-frequency tickets, and the floating assistant trigger.
- Borders are normally one pixel. The role-selection card uses a three-pixel focus outline, while the context-preview style defines a one-off three-pixel left accent border but is not present in current HTML.

## Components

### Buttons

Buttons are compact, semibold, and operational, with a 2.5rem minimum height, 6px corners, and 1rem horizontal padding.

- **Primary:** solid operational blue with white text; hover darkens to the strong blue.
- **Secondary:** white surface, strong border, and strong-blue text; hover shifts to blue border and pale-blue background.
- **Icon button:** square 2.5rem transparent control with muted text and a neutral hover fill.
- **Text link:** strong-blue semibold text with underline added on hover.
- **Small actions:** pagination, request approval/rejection, modal table actions, and calendar actions use local compact variants built from the same colors and radius scale.
- **Inconsistency:** `button--danger` is used for deletion in client and schedule dialogs but has no CSS definition. `button--compact` is injected into supervision banners but also has no definition.

### Fields and Filters

Text inputs and selects are full-width, 2.5rem high, white, and bounded by the strong neutral border with 6px corners. Labels are semibold; help/error text sits below at caption size. Search fields place a Font Awesome search icon inside the left edge and add 2.5rem left padding. Disabled fields use the muted surface and subtle text. Checkboxes use the primary accent color.

- A shared `:focus-visible` outline applies to buttons, links, inputs, and selects.
- Textareas visually match fields but are not included in the shared focus-visible selector.
- No explicit shared invalid/error border state is implemented for fields; error styling exists only as supporting text or an inline error container.

### Panels, Cards, and Containers

Shared cards/panels are white with an 8px radius, one-pixel border, and low shadow. Panel headers use 1.25rem padding and a bottom divider. Page-specific workspaces frequently place toolbars, data tables, tabs, or summary bands inside a panel rather than nesting multiple generic cards.

- The dashboard stylesheet adds `overflow: hidden` to all panels; pages that do not load that stylesheet do not receive this behavior.
- Compact dashboard panels, KPI tiles, report cards, record cards, activity items, request context boxes, and access cards are distinct implementations rather than variants defined in the shared component file.

### Badges, Pills, and Progress

Status badges are compact text pills using paired semantic foreground/background colors. The cycle indicator and visit-frequency tickets use the same pill silhouette. Progress appears as a labeled percentage plus a thin blue track in client and team views; the text value prevents the track color from being the sole signal.

### Tables and Lists

Representative views use grid-based client, cardex, contact, request, reminder, programming, visit-history, and calendar structures. Supervisor views reuse the KPI system but add a dedicated team table and approval-request list. Table headers are compact uppercase Poppins on subtle surfaces; rows use borders and optional subtle hover fills. Native table markup appears only inside dashboard dialogs; most primary data views use `div`/`article` grids, with ARIA table roles applied comprehensively only to the main dashboard cardex.

### Navigation, Tabs, and Segmented Controls

- Sidebar navigation is the most consistently shared application component.
- Segmented controls use a subtle container, transparent inactive options, and a white selected option with strong-blue text and low shadow.
- Dashboard place filters use a different selected treatment: a solid-blue button with white text and `aria-pressed` state.
- Client workspace tabs use a two-pixel blue underline and strong-blue text for the active tab.
- **Accessibility gap:** the client-detail tab buttons declare `role="tab"` but do not expose `aria-selected`, `aria-controls`, or associated `tabpanel` roles. Several segmented controls change only the CSS active class and do not expose pressed/selected state.

### Dialogs, Popovers, Toasts, and Assistant

- Dialogs are centered white panels with a dimmed/blurred backdrop, structured header/body/footer regions, and compact close controls.
- Dashboard dialogs are wider and table-oriented; workflow dialogs are generally capped at 34rem.
- Popovers and toasts use the floating shadow and shared surface language.
- The assistant widget is injected on every application page and uses a circular blue floating trigger plus a compact panel. It is an implemented global behavior, but its chat-like presentation is otherwise a one-off.
- `toast--success` has a border treatment. `toast--error` is emitted by request code but has no matching style.
- Tooltip rules are present, including hover and focus selectors, but the generated tooltip pseudo-element is then forced to `display: none !important`; tooltips are effectively disabled.

### Representative-Specific Patterns

- **Resumen:** KPI tiles, cycle/place filter, **Cumpleaños**, **Recordatorios Pendientes**, and the cardex frequency grid.
- **Clientes / Perfil de Cliente:** wide portfolio table, identity and location panels, cycle-frequency strip, tabs, records, attention schedule, and visit/follow-up dialogs.
- **Programación:** weekly appointment list and horizontally scrollable monthly calendar.
- **Contactos realizados / Solicitudes / Reportes:** dense operational tables or report tiles using the shared shell, panels, badges, and actions.

### Supervisor-Specific Patterns

- **Resumen de equipo:** representative KPI system plus a wide team table with coverage track, pending/revisit/supervised counts, sorting, and **Ver visitador** action.
- **Solicitudes:** stacked request records with **Ver detalle**, **Aprobar**, and **Rechazar** controls, plus detail and rejection dialogs.
- **Cartera supervisada:** representative information is reused in read-only mode with a visible supervision banner, supervisor identity, and **Volver al equipo** navigation.

## Do's and Don'ts

### Do

- **Do** treat the shared token, base, layout, and component files as the strongest evidence of established visual convention.
- **Do** use the light palette as the current default and document dark styling only as the optional variant that is already implemented.
- **Do** preserve visible Spanish terminology, including role and module names, when extending an existing pattern.
- **Do** preserve the compact operational density, 4px spacing rhythm, restrained 4/6/8px corner scale, border-first surfaces, and blue active/action hierarchy when reproducing current screens.
- **Do** keep representative and supervisor navigation scopes distinct, and make supervision/read-only context explicit in both text and structure.
- **Do** retain text or icon/text labels alongside semantic colors for status and progress.
- **Do** treat responsive behavior as desktop-first: fixed shell on wide screens, drawer navigation below 75rem, and stacked or scrollable work areas on small screens.

### Don't

- **Don't** treat page-specific report cards, assistant UI, calendars, KPI tiles, access selector, or supervisor tables as universal components without further extraction work.
- **Don't** silently choose between duplicated search, pagination, footer, modal, panel, or mobile rules; the code currently contains multiple versions whose effective behavior depends on stylesheet load order.
- **Don't** use the undefined `shadow-lg` or `text-md` references as valid design tokens.
- **Don't** assume `button--danger`, `button--compact`, or `toast--error` has an established visual treatment; these variants are referenced but not styled.
- **Don't** infer a Material Symbols icon system from the generic CSS declaration; the implemented pages use vendored Font Awesome.
- **Don't** infer a global decorative-gradient language from the skeleton shimmer.
- **Don't** infer one unified responsive table behavior; current surfaces variously scroll, hide columns, reflow, or stack.

### Recorded Accessibility and Responsive Gaps

These are observations of the current implementation, not new design rules:

- Skip links and labeled primary landmarks are present on the access page, representative dashboard, and supervisor summary, but absent from most other pages.
- Navigation and sidebar landmarks have explicit accessible labels only on a subset of pages.
- Many icon spans are not marked `aria-hidden`; accessible names are generally supplied for icon-only buttons, but treatment is inconsistent.
- Five client-detail dialogs lack `aria-labelledby` connections even though visible headings are present. Modal focus trapping and focus restoration are not implemented consistently.
- Client-detail tabs lack selected/controlled relationships, and several segmented controls do not expose their selected state.
- Textareas do not receive the shared focus-visible outline selector.
- Dashboard, team, and workflow grids can remain wider than the viewport and depend on horizontal scrolling or selective column removal.
- Multiple competing mobile KPI rules and mixed breakpoint units make final small-screen behavior dependent on cascade order rather than one documented responsive contract.
