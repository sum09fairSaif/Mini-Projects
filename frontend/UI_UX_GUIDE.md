# UI/UX Guide — Cancer Diagnostic Referral Tracking Platform

This guide captures the visual and interaction rules used in the prototype so future screens stay consistent, modern, and clinically usable.

## 1) Design principles

1. **Clarity before decoration**  
   Critical workflow state (overdue, blocked, completed) must be instantly visible.

2. **Action-oriented screens**  
   Every view should make the "next clinical action" obvious (follow up, call patient, review result).

3. **Progressive detail**  
   Start with high-level referral status, then allow drill-down into timeline and message history.

4. **Consistency across facilities**  
   Same status colors, chips, and terminology in all hospitals/labs to reduce training overhead.

5. **Low-cognitive load for nurses**  
   Prioritize readable tables, strong hierarchy, and minimal clicks for outreach workflows.

## 2) Visual system

### Color semantics
- **Primary blue:** navigation, key CTAs, links
- **Green:** healthy pipelines, completed states
- **Amber:** due soon / needs review
- **Red:** overdue / action required

### Typography
- Base font: Inter
- Dashboard title: 1.4rem
- Section titles: 1rem
- Body: 0.88–0.92rem
- Meta text: 0.78–0.84rem

### Spacing and rhythm
- Use 8px spacing scale (8, 12, 16, 24)
- Cards: 16px internal padding
- Grid gap: 12–16px
- Section headers separated by subtle borders

## 3) Core components to standardize

- **Status chips** (`healthy`, `due today`, `overdue`, `complete`)
- **KPI cards** (title + value + trend/meta)
- **Referral queue table** (sortable + filterable)
- **Timeline events** (source + timestamp + event category)
- **Integration health cards** (feed name + lag + status)
- **Segmented filters** (All / Overdue / Today)

## 4) UX improvements to add next

1. **Sticky action rail in referral detail**
   - Call patient
   - Send SMS/WhatsApp
   - Mark diagnostic completed
   - Escalate to navigator

2. **Facility-level drilldown**
   - Click any KPI to open filtered queue by region/facility/cancer type.

3. **Saved views for care teams**
   - "My overdue referrals"
   - "Results available today"
   - "Pending over 7 days"

4. **Keyboard-first productivity**
   - `/` to search
   - `n` for new referral
   - `g + q` for work queue

5. **Mobile responsive workflow cards**
   - Replace dense tables with stacked referral cards and quick actions.

## 5) Accessibility checklist

- Minimum contrast ratio 4.5:1 for text
- Focus states on all interactive controls
- Keyboard navigation for all actions
- ARIA labels for filter chips and status icons
- Color + text labels together (never color-only status)

## 6) Recommended frontend stack migration path

Current prototype is static HTML/CSS/JS.  
For production, move to:

- **Next.js + TypeScript**
- **Tailwind CSS + component primitives**
- **TanStack Table** for queue grids
- **React Query** for async data + caching
- **Charting** (Recharts / ECharts) for pathway analytics

## 7) Suggested page map

1. Referral Dashboard
2. Nurse Work Queue
3. Referral Detail + Timeline
4. Patient Profile + Longitudinal Summary
5. Integration Monitor
6. Consent & Access Audit
7. Facility Performance Analytics

