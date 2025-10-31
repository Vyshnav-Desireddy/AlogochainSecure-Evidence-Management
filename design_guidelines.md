# AlgoChain: Secure Chain of Custody - Design Guidelines

## Design Approach

**Selected Framework**: Material Design principles adapted for blockchain/enterprise applications
**Justification**: This is a utility-focused, information-dense application requiring clear data hierarchy, strong visual feedback for verification states, and professional aesthetics suitable for legal/law enforcement contexts.

**Core Design Principles**:
- Clarity and transparency in all data presentations
- Strong visual indicators for verification states (verified/unverified/tampered)
- Hierarchical information architecture supporting quick scanning
- Trust-building through professional, structured layouts
- Real-time feedback integration without distraction

---

## Typography System

**Font Families**:
- Primary: Inter (via Google Fonts) - exceptional readability for data-dense interfaces
- Monospace: JetBrains Mono - for transaction IDs, hashes, timestamps

**Hierarchy**:
- Page Headers: text-3xl font-semibold tracking-tight
- Section Headers: text-xl font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base font-normal
- Metadata Labels: text-sm font-medium uppercase tracking-wide
- Data Values: text-sm font-mono
- Timestamps: text-xs font-mono
- Helper Text: text-xs

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, and 8 (p-2, p-4, p-8, gap-4, space-y-8, etc.)

**Application Layout**:
- **Three-column layout**: Left sidebar (w-64), Main content (flex-1), Right audit panel (w-80)
- **Top Navigation Bar**: h-16 with role switcher and primary actions
- **Sidebar**: Fixed position, full height, contains search and filters
- **Main Area**: Scrollable, contains evidence list or detail view
- **Audit Panel**: Fixed, scrollable independently, displays live feed

**Responsive Behavior**:
- Desktop (lg+): Full three-column layout
- Tablet (md): Collapsible sidebar, audit panel as overlay
- Mobile: Single column, hamburger menu for navigation

**Container Structure**:
- Page padding: p-8
- Card padding: p-6
- Section spacing: space-y-8
- Grid gaps: gap-4 for cards, gap-6 for major sections

---

## Component Library

### Navigation Components

**Top Bar**:
- Height: h-16
- Horizontal padding: px-8
- Contains: App logo/name (left), role switcher dropdown (right), primary action button (right)
- Role switcher: Dropdown with distinct icons for Officer/Lab/Court roles
- Elevation/shadow: shadow-sm

**Sidebar**:
- Width: w-64
- Vertical padding: py-4, horizontal: px-4
- Search input at top with icon
- Filter sections with collapsible groups
- Section spacing: space-y-6

### Data Display Components

**Evidence Card** (in list view):
- Structure: Horizontal layout with file type icon (left), metadata (center), status badge (right)
- Padding: p-4
- Border radius: rounded-lg
- Spacing: gap-4 between elements
- Includes: Case ID (text-sm font-medium), Description (text-base), Timestamp (text-xs font-mono), Status badge

**Detail Panel** (evidence detail view):
- Hero section: File preview area (if image/PDF) or file type icon with large display
- Metadata grid: 2-column layout on desktop (grid-cols-2 gap-4)
- Custody history timeline: Vertical timeline with connecting lines
- Action buttons: Positioned at top-right of panel

**Audit Log Entry**:
- Horizontal layout: Icon (left, w-8 h-8), Content (center), Timestamp (right)
- Padding: p-3
- Border on left side (border-l-4) with state-specific treatment
- Text hierarchy: Action type (text-sm font-medium), Details (text-xs), Timestamp (text-xs font-mono)

**Timeline Component** (custody history):
- Vertical line connecting events (border-l-2)
- Event nodes: Circle markers (w-3 h-3 rounded-full) positioned on line
- Event cards: ml-8 from line, p-4, rounded-lg
- Spacing between events: space-y-6

### Form Components

**Add Evidence Modal**:
- Width: max-w-2xl
- Structure: Two-step visual flow (file upload → metadata entry)
- File upload area: Large dropzone (h-48) with dashed border, centered icon and text
- Hash display: Prominent monospace text field (read-only) after file selection
- Form grid: 2-column layout for metadata fields
- Footer: Cancel (left) and Submit (right) buttons with space-x-4

**Transfer Custody Modal**:
- Width: max-w-lg
- Evidence summary card at top
- Target role selector: Radio buttons with large clickable areas (p-4 each)
- Note field: Textarea (h-24)
- Clear action buttons in footer

### Interactive Elements

**Status Badges**:
- Padding: px-3 py-1
- Border radius: rounded-full
- Typography: text-xs font-semibold uppercase tracking-wide
- States: Verified (with checkmark icon), Pending, Transferred, Tampered (with alert icon)

**Verification Display**:
- Large result card with icon (h-32 w-32 centered)
- Result headline (text-2xl font-semibold)
- Proof details grid below (transaction ID, block timestamp, CID)
- Monospace formatting for all technical identifiers

**Action Buttons**:
- Primary: px-6 py-3, rounded-lg, text-base font-medium
- Secondary: px-4 py-2, rounded-md, text-sm font-medium
- Icon buttons: w-10 h-10, rounded-full for compact actions
- All buttons include icons alongside text where appropriate

### Search & Filter Components

**Search Bar**:
- Full width with icon prefix
- Height: h-12
- Padding: pl-12 pr-4
- Border radius: rounded-lg
- Placeholder guides user to search by case ID, tx ID, or hash

**Filter Groups**:
- Collapsible sections with header (flex justify-between)
- Checkbox lists with spacing (space-y-2)
- Clear filters button at bottom
- Visual count badges showing active filters

### Feedback Components

**Toast Notifications**:
- Positioned: top-right corner
- Width: max-w-sm
- Padding: p-4
- Border radius: rounded-lg
- Includes icon (left), message (center), close button (right)
- Types: Success, Error, Info, Warning

**Loading States**:
- Skeleton loaders for data cards (animated pulse)
- Spinner for button loading states (inline with text)
- Progress indicators for file uploads (h-2 rounded-full)

---

## Animation Guidelines

**Minimal, purposeful animations only**:
- Modal open/close: fade + scale (duration-200)
- Toast notifications: slide-in from right (duration-300)
- Audit log new entries: highlight flash then fade (duration-500)
- Verification result: Scale-in icon with bounce (duration-400)
- No scroll animations, no parallax effects, no complex transitions

---

## Images

**Not applicable** - This is a data-driven enterprise application focused on evidence records and blockchain transactions. The interface is purely functional with no marketing or hero imagery. All visual elements are UI components, icons, and data visualizations.

**File previews**: When evidence files are images or PDFs, display them in a constrained container (max-h-96) with object-fit cover, rounded corners (rounded-lg), and appropriate aspect ratio handling.

---

## Icons

**Library**: Heroicons (via CDN)
**Usage**:
- Navigation: home, search, filter, list icons
- Evidence types: document, image, video, folder icons
- Actions: upload, download, transfer, verify (shield-check), delete icons
- Status: check-circle (verified), exclamation-triangle (tampered), clock (pending)
- Audit: user-circle, arrow-right, shield, clipboard icons
- Sizes: w-5 h-5 (default), w-6 h-6 (prominent), w-4 h-4 (inline with text)

---

## Accessibility Considerations

- All interactive elements maintain minimum touch target size (44x44px)
- Form inputs include visible labels (not just placeholders)
- Status indicators use both color and icons for clarity
- Focus states clearly visible on all interactive elements (ring-2 ring-offset-2)
- Contrast ratios meet WCAG AA standards for all text
- Screen reader text for icon-only buttons
- Keyboard navigation support throughout application
- ARIA labels for dynamic content (audit log updates)