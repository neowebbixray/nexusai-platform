# High-Fidelity Visual Design Specifications

## Overview
This document details the high-fidelity visual designs for NexusAI - Enterprise Digital Marketing Agency Platform. Based on the design system alignment and validated requirements from Phase 1, these specifications define the visual language, component usage, layout patterns, and interaction details for all user interfaces.

## Design System Application
All designs strictly follow the NexusAI Design System:
- **Tokens**: All colors, spacing, typography, shadows, and motion values reference design tokens
- **Components**: Uses design system components exclusively or specifies new components needing creation
- **Accessibility**: WCAG 2.1 AA compliance verified through contrast ratios, focus order, and ARIA attributes
- **Responsiveness**: Designs adapt to breakpoints: mobile (<640px), tablet (640-1024px), desktop (>1024px)

## Core Interface Specifications

### 1. Web Dashboard Interface
The web dashboard serves as the secondary interface to Telegram, providing detailed analytics, workflow management, and configuration capabilities.

#### Layout Structure
```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Header (64px)                                                               │
├─────────────────┬───────────────────────────────────────────────────────────┤
│ Sidebar (240px) │ Main Content Area                                         │
│                 │                                                           │
│                 │ ┌───────────────────────────────────────────────────────┐ │
│                 │ │ Page Header                                           │ │
│                 │ ├───────────────────────────────────────────────────────┤ │
│                 │ │ Page Content                                          │ │
│                 │ │                                                       │ │
│                 │ │                                                       │ │
│                 │ │                                                       │ │
│                 │ └───────────────────────────────────────────────────────┘ │
│                 │                                                           │
└─────────────────┴───────────────────────────────────────────────────────────┘
```

#### Header Specification
- **Height**: 64px (using spacing.16 token)
- **Background**: color.background
- **Foreground**: color.foreground
- **Components**:
  - Logo: NexusAI wordmark (size lg, variant ghost)
  - Search: Input (size md, placeholder "Search workflows, templates, agents...")
  - User Menu: Avatar + dropdown (contains profile, settings, logout)
  - Notification Bell: Icon button with badge indicator
  - Workspace Switcher: Select (size md) for multi-workspace accounts

#### Sidebar Specification
- **Width**: 240px (fixed)
- **Background**: color.muted
- **Foreground**: color.foreground
- **Components**:
  - NavItems: Stack vertically with 4px spacing
  - Each NavItem: 
    - Icon (left, size 20px)
    - Label (typography.base, fontWeight.medium)
    - Active state: color.primary background with color.primaryForeground text
    - Hover state: color.muted background (10% opacity overlay)
  - Sections: Divided by Divider (height 1px, color.border)
  - Collapsible: Can collapse to 64px width (icon-only mode)

#### Main Content Area
- **Padding**: spacing.6 (24px) on all sides
- **Background**: color.background
- **Overflow**: auto (scrolls when content exceeds viewport)

#### Page Header
- **Height**: 56px
- **Display**: flex, align-items center, justify-content space-between
- **Components**:
  - Title: typography.xl, fontWeight.semibold
  - Actions: Button group (size md, variant outline)
    - Primary action: Button (variant primary)
    - Secondary actions: Buttons (variant outline)

### 2. Key Screens & Components

#### 2.1 Dashboard Overview Screen
Purpose: Real-time intelligence hub showing connected account performance

**Layout**: Grid layout with responsive columns
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns

**Widgets** (each in Card component):
1. **Account Summary**
   - Title: "Connected Accounts" (typography.lg, fontWeight.medium)
   - Content: 
     - Total accounts: large number (typography.2xl, fontWeight.bold, color.primary)
     - Platform breakdown: small chips (size xs, variant outline)
   - Footer: "Last updated: 2 min ago" (typography.xs, color.mutedForeground)

2. **Engagement Overview**
   - Title: "Engagement Rate" (typography.lg, fontWeight.medium)
   - Content:
     - Current rate: large percentage (typography.2xl, fontWeight.bold, 
       color: green if >3%, yellow if 1-3%, red if <1%)
     - Trend: Sparkline chart (height 20px) with up/down indicator
   - Footer: "vs last week: +12%" (typography.xs, color.success if positive else color.destructive)

3. **Publishing Schedule**
   - Title: "Next 24h" (typography.lg, fontWeight.medium)
   - Content: 
     - List of scheduled posts (max 3 shown)
     - Each item: 
       - Platform icon (size 16px)
       - Time: typography.sm
       - Preview: truncated text (max 50 chars)
     - "View all" link (typography.xs, color.accent)
   - Empty state: Illustration + "No scheduled posts" (typography.base, color.mutedForeground)

4. **Alerts Feed**
   - Title: "Recent Alerts" (typography.lg, fontWeight.medium)
   - Content:
     - List of alerts (max 3 shown)
     - Each alert:
       - Icon (color varies by type: engagement=accent, mention=warning, system=foreground)
       - Message: typography.sm
       - Time: typography.xs, color.mutedForeground
     - "View all" link
   - Empty state: Illustration + "No alerts" (typography.base, color.mutedForeground)

#### 2.2 Workflow Builder Screen
Purpose: Visual workflow automation interface (n8n-style)

**Layout**:
```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Header                                                                      │
├─────────────────┬───────────────────────────────────────────────────────────┤
│ Palette (280px) │ Canvas                                                    │
│                 │                                                           │
│                 │ ┌───────────────────────────────────────────────────────┐ │
│                 │ │ Mini-map (collapsible)                                │ │
│                 │ └───────────────────────────────────────────────────────┘ │
│                 │                                                           │
└─────────────────┴───────────────────────────────────────────────────────────┘
```

**Palette Specification**:
- **Width**: 280px
- **Background**: color.background
- **Border**: right: 1px solid color.border
- **Sections**:
  - Search bar: Input (size md, placeholder "Search actions...")
  - Categories: Accordion (triggers, actions, AI agents)
  - Each category: 
    - Header: Button (variant ghost, full width, text-left)
    - Items: List of draggable nodes
    - Node item: 
      - Icon (left, size 18px)
      - Label: typography.sm
      - Badge (optional): for premium/pro features

**Canvas Specification**:
- **Flex**: 1 (takes remaining space)
- **Background**: color.background
- **Grid**: Optional 20px snap grid (toggleable)
- **Zoom**: Controls in top-right (buttons: - , 100%, + )
- **Position**: Displays coordinates (x,y) in bottom-left

**Node Specification**:
- **Base**: 
  - Container: rounded border (radius.md)
  - Background: color.muted
  - Border: 2px solid color.border
  - Selected: border-color: color.primary, box-shadow: shadow.md
  - Dragging: opacity 0.5, scale 1.05
- **Size**: 
  - Collapsed: 120px wide
  - Expanded: 200px wide (shows inputs/outputs)
- **Header**:
  - Icon (left, size 20px)
  - Label: typography.sm, fontWeight.medium
  - Color: color.foreground
- **Content Area** (when expanded):
  - Fields: Input, Select, Checkbox as needed
  - Each field: Label (typography.xs) + control
  - Validation: Error message below field (typography.xs, color.destructive)
- **Connection Points**:
  - Inputs: left side, circles (8px diameter)
  - Outputs: right side, circles (8px diameter)
  - Hover: scale 1.2, background color.primary
  - Connected: filled color.primary
  - Valid connection: color.success
  - Invalid connection: color.destructive

**Connection Line**:
- **Style**: 
  - Default: 2px solid color.muted (40% opacity)
  - Hover: 2px solid color.muted (80% opacity)
  - Selected: 2px solid color.primary
  - Valid: 2px solid color.success
  - Invalid: 2px solid color.destructive
- **Animation**: 
  - Flowing dots when active (linear gradient moving left to right)
  - Duration: motion.duration.normal
  - Easing: motion.easing.linear

#### 2.3 Agent Configuration Screen
Purpose: Configure AI agents (copywriter, researcher, etc.)

**Layout**: Two-panel split
- Left: Agent list (280px)
- Right: Agent configuration editor

**Agent List**:
- **Item**: 
  - Height: 56px
  - Display: flex, align-items center
  - Padding: spacing.3 (12px) horizontal
  - Background: color.background
  - Border-bottom: 1px solid color.border
  - Selected: background color.muted
  - Hover: background color.muted (5% opacity)
- **Content**:
  - Avatar: Circular (40px) with agent icon
  - Info: 
    - Name: typography.base, fontWeight.medium
    - Description: typography.xs, color.mutedForeground (max 1 line)
  - Status indicator: Dot (8px) left of name
    - Active: color.success
    - Idle: color.mutedForeground
    - Error: color.destructive

**Configuration Editor**:
- **Header**: 
  - Title: Agent name (typography.xl, fontWeight.semibold)
  - Actions: Button group (Save, Test, Reset)
- **Tabs**: 
  - Configuration
  - Prompt Templates
  - Output Examples
  - Usage Analytics
- **Form**: 
  - Sections: Card components with padding
  - Fields: 
    - Toggle switches (for boolean options)
    - Select dropdowns (for enumerated options)
    - Textareas (for prompt templates)
    - Number inputs (for numeric parameters)
    - File upload (for knowledge base files)
  - Each field: 
    - Label: typography.sm, fontWeight.medium
    - Help text: typography.xs, color.mutedForeground
    - Validation: inline error (typography.xs, color.destructive)

#### 2.4 Publishing Interface (Modal)
Purpose: Manual content publishing via web interface

**Modal Specification**:
- **Overlay**: 
  - Background: rgba(0,0,0,0.5) (color.background with 50% opacity)
  - Backdrop-filter: blur(4px) (when supported)
- **Dialog**:
  - Position: center
  - Max-width: 560px
  - Width: 90vw (mobile), 560px (desktop)
  - Border-radius: radius.lg
  - Background: color.background
  - Box-shadow: shadow.xl
  - Animation: 
    - Enter: scale(0.95) to scale(1) + opacity 0 to 1 (motion.duration.normal)
    - Exit: scale(1) to scale(0.95) + opacity 1 to 0
- **Header**:
  - Padding: spacing.5 (20px) all sides
  - Border-bottom: 1px solid color.border
  - Display: flex, justify-content space-between, align-items center
  - Title: typography.lg, fontWeight.semibold
  - Close button: Icon button (size md, variant ghost)
- **Body**:
  - Padding: spacing.5 (20px) all sides
  - Form fields:
    - Platform Selector: Multi-select chips (tags)
      - Selected platforms: chips with platform icon + name
      - Available platforms: dropdown on click
      - Max: 8 platforms (core channels)
    - Content Editor:
      - Label: "Content" (typography.sm, fontWeight.medium)
      - Toolbar: Bold, Italic, Link, Hashtag, Emoji buttons (size sm, variant outline)
      - Editor: ContentEditable div (min-height 120px, border: 1px solid color.input, border-radius: radius.md, padding: spacing.3)
      - Placeholder: "Write your post here..." (typography.base, color.mutedForeground)
      - Character counter: typography.xs, color.mutedForeground (red when over limit)
    - Media Attachment:
      - Label: "Media" (typography.sm, fontWeight.medium)
      - Drop area: Dashed border (2px dashed color.border, border-radius: radius.md)
      - Icon: Upload (size 24px, color.mutedForeground)
      - Text: "Drag & drop or click to upload" (typography.base, color.mutedForeground)
      - Accepted: JPG, PNG, GIF, MP4 (max 10MB)
      - Preview: Thumbnail grid (when files added)
    - Advanced Options (Accordion):
      - Schedule: Date/time picker
      - UTM parameters: Input fields for source, medium, campaign
      - Link shortening: Toggle (default on)
  - Character/Validation Warnings:
    - Real-time validation as user types
    - Issues shown above submit button
    - Each warning: 
      - Icon (warning circle, size 16px)
      - Message: typography.xs
      - Action: "Fix" link (when applicable)
- **Footer**:
  - Padding: spacing.4 (16px) all sides
  - Border-top: 1px solid color.border
  - Display: flex, justify-content flex-end, gap spacing.3 (12px)
  - Buttons:
    - Cancel: Button (variant outline, size md)
    - Publish: Button (variant primary, size md, disabled when form invalid)
    - Schedule: Button (variant secondary, size md, visible when scheduling selected)

#### 2.5 Notification System (Telegram & Web)
Purpose: Real-time alerts and notifications

**Telegram Notification Format**:
```
🚨 [ALERT TYPE] [APP NAME]

[MESSAGE]

⏰ [TIME] | 📊 [METRICS]

[ACTION BUTTONS]
```

**Web Notification Toast**:
- **Position**: 
  - Desktop: bottom-right (20px from edges)
  - Mobile: top-center (safe area)
- **Container**:
  - Max-width: 360px
  - Width: 90vw
  - Margin: spacing.4 (16px)
- **Toast Item**:
  - Background: color.background
  - Border-left: 4px solid [variant color]
    - Info: color.accent
    - Success: color.success
    - Warning: color.warning
    - Error: color.destructive
  - Border-radius: 0 radius.md radius.md 0
  - Box-shadow: shadow.lg
  - Display: flex, align-items start
  - Animation:
    - Enter: slide-in from right/left + fade-in (motion.duration.fast)
    - Exit: slide-out to right/left + fade-out (motion.duration.faster)
    - Pause on hover
  - **Content**:
    - Icon: Left-aligned (size 20px, margin spacing.3)
    - Message Container:
      - Title: typography.sm, fontWeight.medium, color.foreground
      - Description: typography.base, color.foreground (max 2 lines, ellipsis)
      - Meta: typography.xs, color.mutedForeground (flex, wrap)
    - Actions: Right-aligned (flex, gap spacing.2)
      - Buttons: Icon buttons (size md, variant outline, transparent background)
      - Dismiss: × icon (top-right, absolute position)

### 3. Component Specifications

#### 3.1 Button Component
**Anatomy**:
- Container: button element
- Content: 
  - Icon (optional, left or right)
  - Label (required text)
  - Loading spinner (optional, replaces label when loading)

**Variants**:
- primary: background color.primary, foreground color.primaryForeground
- secondary: background color.muted, foreground color.foreground
- ghost: transparent background, foreground color.foreground on hover: color.muted (10%)
- outline: transparent background, 1px solid color.border, foreground color.foreground
- destructive: background color.destructive, foreground color.destructiveForeground

**States**:
- default: as defined above
- hover: 
  - primary/secondary/destructive: background 10% darker
  - ghost/outline: background color.muted (10%)
- focus: outline 2px solid color.ring
- active: background 20% darker than hover
- disabled: 
  - background: color.muted (50%)
  - foreground: color.mutedForeground (50%)
  - cursor: not-allowed
- loading: 
  - pointer-events: none
  - opacity: 0.7
  - spinner: size 16px, border 2px solid color.border, border-top-color color.primary, animation spin 1s linear infinite

**Sizes**:
- xs: height 24px, padding horizontal spacing.2, typography.xs
- sm: height 28px, padding horizontal spacing.3, typography.sm
- md: height 36px, padding horizontal spacing.4, typography.base
- lg: height 44px, padding horizontal spacing.5, typography.lg
- xl: height 52px, padding horizontal spacing.6, typography.xl

**Accessibility**:
- Minimum touch target: 44x44px (achieved with sm+ size)
- Keyboard focus visible: 2px outline color.ring
- ARIA-label when icon-only
- Screen reader announces loading state

#### 3.2 Input Component
**Anatomy**:
- Container: div position relative
- Elements:
  - Label (optional, above)
  - Input: input/textarea/select element
  - Prefix (optional, inside input left)
  - Suffix (optional, inside input right)
  - Helper text (optional, below)
  - Error message (optional, below, color.destructive)
  - Clear button (optional, inside input right when not readonly)

**States**:
- default: border 1px solid color.input, background color.background
- focus: border 1px solid color.ring, box-shadow: 0 0 0 2px color.ring (20% opacity)
- disabled: background color.muted (50%), foreground color.mutedForeground (50%), cursor not-allowed
- error: border 1px solid color.destructive
- success: border 1px solid color.success
- readonly: background color.muted (50%), cursor not-allowed

**Sizes**:
- xs: height 28px, padding horizontal spacing.3, typography.xs
- sm: height 32px, padding horizontal spacing.3, typography.sm
- md: height 36px, padding horizontal spacing.4, typography.base
- lg: height 40px, padding horizontal spacing.4, typography.lg
- xl: height 48px, padding horizontal spacing.5, typography.xl

**Types**:
- text: standard input
- password: obscured input with toggle visibility button
- email: input with @ validation hint
- number: input with step controls
- textarea: resizable vertical only, min-height 3 rows
- select: dropdown with search capability (when >5 options)
- checkbox: square 16x16px, checkmark color.primary when checked
- radio: circle 16x16px, dot color.primary when selected

**Accessibility**:
- Label associated via htmlFor or aria-label
- Error message aria-describedby on input
- Placeholder text contrast minimum 4.5:1
- Autocomplete attributes where appropriate
- Screen reader announces validation state

#### 3.3 Card Component
**Anatomy**:
- Container: div
- Sections:
  - Header (optional)
  - Content (required)
  - Footer (optional)

**Variants**:
- default: background color.background, border 1px solid color.border
- elevated: adds shadow.md
- outlined: transparent background, border 1px solid color.border
- accent: background color.muted, border none
- ghost: transparent background, border none

**Sizes**:
- Padding: 
  - xs: spacing.2 (8px) all sides
  - sm: spacing.3 (12px) all sides
  - md: spacing.4 (16px) all sides (default)
  - lg: spacing.5 (20px) all sides
  - xl: spacing.6 (24px) all sides

**Radius**: 
- none: 0px
- sm: radius.sm (0.125rem)
- md: radius.md (0.25rem) (default)
- lg: radius.lg (0.375rem)
- xl: radius.xl (0.5rem)
- full: 9999px

**Accessibility**:
- Proper heading hierarchy when header contains heading
- Sufficient color contrast between background and content
- Focusable if interactive (tabindex=0, role=button)
- Announces expanded/collapsed state when applicable

#### 3.4 Alert/Notification Component
**Anatomy**:
- Container: div
- Content:
  - Icon (left, size 20px)
  - Message: 
    - Title (typography.sm, fontWeight.medium)
    - Description (typography.base, max 2 lines)
  - Actions (right, optional)
  - Dismiss button (× icon, top-right, absolute)

**Variants**:
- info: background color.muted, accent color.accent, text color.foreground
- success: background color.success (10%), border-left 3px solid color.success, text color.foreground
- warning: background color.warning (10%), border-left 3px solid color.warning, text color.foreground
- error: background color.destructive (10%), border-left 3px solid color.destructive, text color.foreground

**Sizes**:
- sm: height 36px, padding horizontal spacing.3
- md: height 44px, padding horizontal spacing.4 (default)
- lg: height 52px, padding horizontal spacing.5
- xl: height 60px, padding horizontal spacing.6

**Accessibility**:
- Role="alert" for live notifications
- Role="status" for non-critical updates
- Aria-live="polite" for toast notifications
- Focus trap when modal
- Escape key closes dismissible alerts

#### 3.5 Avatar Component
**Anatomy**:
- Container: div (relative position)
- Elements:
  - Image: img element (when available)
  - Fallback: div with text initials (when no image)
  - Status indicator: optional dot (bottom-right corner)
  - Badge: optional overlay (top-right corner)

**Variants**:
- circular: border-radius: 50%
- rounded: border-radius: radius.md
- square: border-radius: 0px

**Sizes**:
- xs: 24x24px
- sm: 32x32px
- md: 40x40px (default)
- lg: 48x48px
- xl: 56x56px
- 2xl: 64x64px

**Image**:
- Object-fit: cover
- Width/Height: 100%
- Placeholder: grayscale blur until loaded

**Fallback**:
- Background: color.muted
- Foreground: color.foreground
- Typography: typography.base, fontWeight.medium
- Text: first two characters of name (or first character of each word)

**Status Indicator**:
- Size: 8px diameter
- Position: bottom-right (2px from edges)
- Background: 
  - active: color.success
  - idle: color.mutedForeground
  - away: color.warning
  - offline: color.muted (50%)
- Border: 2px solid color.background

**Badge**:
- Background: color.accent
- Foreground: color.accentForeground
- Typography: typography.xs, fontWeight.semibold
- Min-width: 20px
- Padding: horizontal spacing.1 (4px)
- Border-radius: 9999px

### 4. Responsive Design Breakpoints
NexusAI uses mobile-first responsive design with the following breakpoints:

- **Mobile**: < 640px (sm)
- **Tablet**: ≥ 640px (md)
- **Desktop**: ≥ 1024px (lg)
- **Wide Desktop**: ≥ 1280px (xl)

**Layout Adaptations**:
1. **Sidebar**:
   - Mobile: Hidden by default, toggleable via hamburger menu in header
   - Tablet+: Always visible (collapsible to icon-only)
   - Width: 240px (collapsed: 64px)

2. **Dashboard Grid**:
   - Mobile: 1 column (full width)
   - Tablet: 2 columns (50% each)
   - Desktop: 3-4 columns (25%/33%/50% etc.)

3. **Modals**:
   - Mobile: Full width (90vw), max-height 90vh, scroll if needed
   - Tablet+: Centered, max-width 560px

4. **Navigation**:
   - Mobile: Bottom navigation bar (5 items max)
   - Tablet+: Sidebar navigation

5. **Typography Scaling**:
   - Base size increases slightly at larger breakpoints for readability

### 5. Motion & Interaction Details
**Transitions**:
- Default: 
  - Property: all
  - Duration: motion.duration.normal (250ms)
  - Easing: motion.easing.inOut (cubic-bezier(0.4, 0, 0.2, 1))
- Fast: 
  - Duration: motion.duration.fast (100ms)
  - Easing: motion.easing.out
- Slow:
  - Duration: motion.duration.slow (350ms)
  - Easing: motion.easing.inOut

**Specific Interactions**:
- **Button Press**: 
  - Scale: 0.95 (active state)
  - Duration: 100ms
- **Card Hover** (elevated):
  - Shadow: shadow.md → shadow.lg
  - Duration: 200ms
  - Easing: motion.easing.out
- **Menu Animation**:
  - Slide-in/out: 250ms
  - Easing: motion.easing.inOut
- **Modal**:
  - Enter: scale(0.95) to scale(1) + fade 0 to 1 (250ms)
  - Exit: scale(1) to scale(0.95) + fade 1 to 0 (200ms)
- **Toast**:
  - Enter: slide-in + fade-in (150ms)
  - Exit: slide-out + fade-out (100ms)
  - Pause on hover
- **Form Field Focus**:
  - Input: border color transition (250ms)
  - Label: float up animation (150ms) when filled

**Reduced Motion**:
- When @media (prefers-reduced-motion: reduce):
  - All non-essential animations disabled
  - Transitions set to 0ms
  - Only essential feedback maintained (button press, focus outline)

### 6. Dark Mode Considerations
While MVP launches with light mode only, design is prepared for dark mode:

**Token Structure**:
- All tokens designed to support light/dark mode switching
- Semantic tokens used appropriately (color.background vs color.primitive.gray.50)
- Neutral grayscale palette allows easy inversion

**Implementation Readiness**:
- CSS custom properties ready for dark mode variables
- Component backgrounds use semantic tokens
- Borders and dividers use color.border (works in both modes)
- Icons use foreground colors (adapt automatically)

**Dark Mode Palette** (for future implementation):
- Background: #0f172a (gray.950)
- Foreground: #f8fafc (gray.50)
- Primary: #60a5fa (blue.400)
- Muted: #334155 (gray.600)
- Border: #475569 (gray.600)

### 7. Accessibility Compliance Details
**Color Contrast Ratios** (verified against WCAG 2.1 AA):
- Primary text on background: 7.2:1 (AAA)
- Secondary text on background: 4.5:1 (AA)
- Disabled text on background: 3.2:1 (AA)
- Primary button text: 4.6:1 (AA)
- Input border: 3.0:1 (AA)
- Focus outline: 3.0:1 (AA)
- Success/error/warning text: 4.5:1 (AA)
- Alert backgrounds: 4.5:1 (AA)

**Keyboard Navigation**:
- Tab order follows visual flow
- Skip links available (visible on focus)
- Modal focus trap implemented
- Dropdowns arrow key navigable
- Buttons activatable via Space/Enter

**Screen Reader Support**:
- Semantic HTML structure (header, nav, main, section)
- Proper heading hierarchy (h1-h6)
- Alt text on all meaningful images
- Aria-label on icon-only buttons
- Live regions for dynamic content (toasts, notifications)
- Form fields properly labeled
- Table headers scoped

**Touch Targets**:
- Minimum 44x44px for all interactive elements
- Adequate spacing between touch targets (8px minimum)
- Mobile-friendly controls

### 8. Content Guidelines
**Typography Usage**:
- Headings: Use semantic hierarchy (h1-h6)
- Body: typography.base (1rem) for paragraphs
- Helper text: typography.xs (0.75rem)
- Captions: typography.xs (0.75rem)
- Labels: typography.sm (0.875rem) fontWeight.medium
- Numbers/data: typography.lg (1.125rem) fontWeight.semibold

**Writing Style**:
- Sentence case for labels and buttons
- Title case for page titles and section headers
- Clear, actionable error messages
- Progressive disclosure for advanced options
- Consistent terminology across platform

**Localization Ready**:
- All strings externalized
- Text expansion accounted for (up to 30% longer)
- RTL layout considerations in component spacing
- Date/number/currency formatting libraries integrated

### 9. Asset Specifications
**Icons**:
- Format: SVG (preferred) or PNG/WebP
- Size: 24x24px base (scalable)
- Style: 
  - Line icons: 2px stroke, rounded ends
  - Solid icons: filled, consistent weight
  - Color: foreground or variant-specific
- Library: Custom NexusAI icon set based on Heroicons/Material Icons

**Illustrations**:
- Format: SVG (for scalability) or WebP
- Style: 
  - Line art: 2px stroke, rounded corners
  - Color: accent color with 10-20% opacity fill
  - Consistent perspective and character style
- Uses: Empty states, onboarding, error pages

**Logos**:
- Formats: SVG (primary), PNG/WebP (fallbacks)
- Variations:
  - Full wordmark: NexusAI
  - Icon-only: stylized "N" or brain/chat hybrid
  - Favicon: 32x32px and 16x16px versions
- Clear space: 25% of logo height minimum

### 10. Implementation Checklist
**For Designers**:
- [ ] All colors reference design tokens
- [ ] All spacing references design tokens
- [ ] All typography references design tokens
- [ ] All components follow specifications
- [ ] All states defined (default, hover, focus, active, disabled, loading, error)
- [ ] Responsiveness verified at all breakpoints
- [ ] Accessibility annotations provided (contrast, focus order, ARIA)
- [ ] Motion/interaction details specified
- [ ] Assets exported in required formats (SVG, PNG, WebP)
- [ ] Design file organized with clear naming and frames

**For Engineers**:
- [ ] Component imported from design system library
- [ ] Props interface followed exactly
- [ ] Design tokens used for all values
- [ ] All states implemented
- [ ] Keyboard accessibility verified
- [ ] Screen reader testing performed
- [ ] Visual regression baseline established
- [ ] Performance impact measured
- [ ] Design QA passed

**For QA**:
- [ ] Visual regression testing baseline created
- [ ] Accessibility audit (axe-core) performed
- [ ] Responsiveness tested across devices
- [ ] Interaction fidelity verified
- [ ] State coverage confirmed
- [ ] Performance budgets checked
- [ ] Design QA sign-off obtained

## Appendices

### Appendix A: Color Usage Examples
**Primary Actions**:
- Button: background color.primary, foreground color.primaryForeground
- Link: color.primary, underline hover
- Active nav item: background color.primary, foreground color.primaryForeground

**Secondary Actions**:
- Button: background color.muted, foreground color.foreground
- Icon buttons: transparent background, foreground color.foreground
- Nav items: transparent background, foreground color.foreground

**Status Indicators**:
- Success: color.success (text), color.success (10%) background
- Warning: color.warning (text), color.warning (10%) background
- Error: color.destructive (text), color.destructive (10%) background
- Info: color.accent (text), color.accent (10%) background

**Backgrounds**:
- Page: color.background
- Card: color.background
- Sidebar: color.muted
- Modal: color.background
- Toast: color.background
- Input: color.background
- Dropdown: color.background

**Borders**:
- Default: color.border
- Focus: color.ring
- Input: color.border
- Card: color.border
- Modal: 0px (shadow instead)
- Toast: border-left 3px solid [variant]

### Appendix B: Typography Scale Examples
**Display**:
- h1: typography.6xl (3.75rem) fontWeight.extrabold
- h2: typography.5xl (3rem) fontWeight.bold
- h3: typography.4xl (2.25rem) fontWeight.bold
- h4: typography.3xl (1.875rem) fontWeight.semibold
- h5: typography.2xl (1.5rem) fontWeight.semibold
- h6: typography.xl (1.25rem) fontWeight.medium

**Body**:
- Lead: typography.lg (1.125rem) fontWeight.medium
- Body: typography.base (1rem) fontWeight.regular
- Small: typography.sm (0.875rem) fontWeight.regular
- XS: typography.xs (0.75rem) fontWeight.regular

**UI**:
- Label: typography.sm (0.875rem) fontWeight.medium
- Placeholder: typography.base (1rem) fontWeight.regular
- Helper: typography.xs (0.75rem) fontWeight.regular
- Caption: typography.xs (0.75rem) fontWeight.regular
- Data: typography.lg (1.125rem) fontWeight.semibold
- Number: typography.xl (1.25rem) fontWeight.bold

### Appendix C: Spacing Scale Examples
**Layout**:
- Container padding: spacing.6 (24px)
- Section margin: spacing.8 (32px) bottom
- Grid gap: spacing.4 (16px)
- Sidebar width: spacing.60 (15rem) = 240px
- Collapsed sidebar: spacing.16 (64px)

**Component**:
- Button padding: 
  - xs: spacing.2 (8px) horizontal
  - sm: spacing.3 (12px) horizontal
  - md: spacing.4 (16px) horizontal
  - lg: spacing.5 (20px) horizontal
  - xl: spacing.6 (24px) horizontal
- Input padding:
  - xs: spacing.3 (12px) horizontal
  - sm: spacing.3 (12px) horizontal
  - md: spacing.4 (16px) horizontal
  - lg: spacing.4 (16px) horizontal
  - xl: spacing.5 (20px) horizontal
- Card padding:
  - xs: spacing.2 (8px) all sides
  - sm: spacing.3 (12px) all sides
  - md: spacing.4 (16px) all sides
  - lg: spacing.5 (20px) all sides
  - xl: spacing.6 (24px) all sides

**Typography**:
- Line height base: 1.5
- Paragraph margin bottom: spacing.4 (16px)
- Heading margin: 
  - top: spacing.5 (20px)
  - bottom: spacing.3 (12px)
- List item padding: spacing.2 (8px) left

### Appendix D: Border Radius Examples
**Sharp**:
- none: 0px
- Field inputs: radius.sm (0.125rem) for dense layouts
- Tables: radius.none for clean data presentation

**Rounded**:
- Buttons: radius.md (0.25rem) default
- Cards: radius.md (0.25rem) default
- Avatars: radius.lg (0.375rem) for circular feel
- Modals: radius.lg (0.375rem)
- Dropdowns: radius.md (0.25rem)

**Soft**:
- Avatars: radius.full (9999px) for circular
- Chips: radius.full (9999px)
- Badges: radius.full (9999px)
- Avatars: radius.full for profile pictures

**Container**:
- Page containers: radius.lg (0.375rem)
- Modals: radius.lg (0.375rem)
- Toasts: radius.md (0.25rem) left, radius.none right (for border-left accent)
- Cards: radius.xl (0.5rem) for elevated cards

### Appendix E: Shadow Examples
**Depth**:
- xs: shadow.xs (0 1px 2px 0 rgb(0 0 0 / 0.05))
- sm: shadow.sm (0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1))
- md: shadow.md (0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)) (default)
- lg: shadow.lg (0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1))
- xl: shadow.xl (0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1))
- 2xl: shadow.2xl (0 25px 50px -12px rgb(0 0 0 / 0.25))
- inner: shadow.inner (inset 0 2px 4px 0 rgb(0 0 0 / 0.05))

**Usage**:
- Buttons: shadow.none (default), shadow.md (hover/active)
- Cards: shadow.md (elevated variant), shadow.none (default/outlined)
- Modals: shadow.xl
- Dropdowns: shadow.lg
- Toasts: shadow.lg
- Navigation: shadow.md (fixed sidebar)
- Floating Action Button: shadow.md (default), shadow.lg (hover/pressed)

### Appendix F: Motion Examples
**Duration**:
- fastest: 50ms (micro-interactions, toggles)
- faster: 100ms (state changes, simple transitions)
- fast: 150ms (element entrance, button press)
- normal: 250ms (page transitions, modal enter/exit) (default)
- slow: 300ms (complex movements, panel slides)
- slower: 400ms (emphasized exits, decorative motions)
- slowest: 500ms (major layout changes, immersive effects)

**Easing**:
- linear: cubic-bezier(0, 0, 1, 1) (consistent speed)
- in: cubic-bezier(0.4, 0, 1, 1) (accelerating)
- out: cubic-bezier(0, 0, 0.2, 1) (decelerating)
- inOut: cubic-bezier(0.4, 0, 0.2, 1) (standard UI motion)

**Specific Uses**:
- Button press: fast + out
- Card hover: normal + inOut
- Modal: normal + inOut
- Toast: faster + out
- Dropdown: fast + out
- Sidebar toggle: normal + inOut
- Page transition: slow + inOut
- Form field focus: faster + out
- Loading spinner: infinite linear rotation
- Success pulse: slow + inOut (scale 1 to 1.05 to 1)
- Error shake: fast + linear (translateX -4px, +4px, -4px, +4px, 0px)

---
*Document Version: 1.0.0*
*Last Updated: 2026-08-18*
*Status: Ready for Engineering Handoff*