# Platform Variant Design Rationale

## Executive Summary

- App: Productivity (tasks + projects)
- Target users: students & professionals across devices
- Strategy: one brand, platform-native patterns per device class

## Platform Analysis

### Mobile

- Primary Use: quick capture, reviewing today
- Adaptations: bottom tabs, big touch targets, minimal chrome
- Unique: haptics, swipe gestures

### Tablet

- Primary Use: planning sessions, reading
- Adaptations: drawer, dual-pane, landscape friendly
- Unique: larger touch targets, split layouts

### Desktop/Web

- Primary Use: productivity, bulk edits
- Adaptations: sidebar + wide content, keyboard shortcuts, hover
- Unique: context menus, multi-select

## Design System Decisions

- Colors: same tokens; contrast tuned for web
- Type: responsive scale (base 16 → 18 on desktop)
- Components: Button/Card variants per platform
- Motion: reduced motion on web, faster durations

## Accessibility

- Semantic roles on web, `accessibilityRole` in RN
- Keyboard focus order & visible focus
- 44–48px min touch targets
- High contrast tokens

## Performance

- Virtualized lists, lazy screens
- Smaller images on mobile, WebP on web
- Reanimated for smooth gestures
- Avoid heavy shadows on mobile

## Platform Comparison Matrix

| Feature      | Mobile      | Tablet           | Desktop      |
| ------------ | ----------- | ---------------- | ------------ |
| Nav          | Bottom tabs | Drawer           | Sidebar/tabs |
| Shortcuts    | Limited     | Some             | Full         |
| Hover        | No          | Limited (stylus) | Yes          |
| Multi-column | Rare        | Sometimes        | Common       |
