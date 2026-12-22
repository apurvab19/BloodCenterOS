# 🎨 BloodCenterOS UI Color Palette Guidelines

## 📌 Primary Theme Colors

| Purpose | Color | Hex |
|---|---|---|
| Primary Brand Red | ![#C8102E](https://via.placeholder.com/15/C8102E/C8102E) | `#C8102E` |
| White | ![#FFFFFF](https://via.placeholder.com/15/FFFFFF/FFFFFF) | `#FFFFFF` |
| Light Gray | ![#A2A2A2](https://via.placeholder.com/15/A2A2A2/A2A2A2) | `#A2A2A2` |
| Background Gray | ![#F5F5F5](https://via.placeholder.com/15/F5F5F5/F5F5F5) | `#F5F5F5` |
| Accent Red | ![#E63946](https://via.placeholder.com/15/E63946/E63946) | `#E63946` |
| Dark Gray Text | ![#6F6F6F](https://via.placeholder.com/15/6F6F6F/6F6F6F) | `#6F6F6F` |

---

# 🧩 Color Usage Guidelines

## 🔴 Primary Red — `#C8102E`

Use for:
- Sidebar active menu
- Primary buttons
- Important actions
- Headers
- Navigation highlights
- Icons
- Main branding

Example:

```css
background-color: #C8102E;
color: #FFFFFF;
```

---

## 🔴 Accent Red — `#E63946`

Use for:
- Hover states
- Alerts
- Secondary highlights
- Notification badges
- Warning emphasis

Example:

```css
background-color: #E63946;
```

---

## ⚪ White — `#FFFFFF`

Use for:
- Cards
- Forms
- Tables
- Main content background
- Text on red buttons

Example:

```css
background-color: #FFFFFF;
```

---

## ⚪ Background Gray — `#F5F5F5`

Use for:
- Main page background
- Dashboard background
- Section separation
- Soft UI areas

Example:

```css
background-color: #F5F5F5;
```

---

## ⚫ Dark Gray — `#6F6F6F`

Use for:
- Main text
- Labels
- Table content
- Secondary headings

Example:

```css
color: #6F6F6F;
```

---

## ⚪ Light Gray — `#A2A2A2`

Use for:
- Placeholder text
- Borders
- Disabled buttons
- Subtle text
- Input borders

Example:

```css
border-color: #A2A2A2;
```

---

# 🖥️ UI Design Rules

## ✅ Keep UI Clean

- Minimalistic hospital-style UI
- Simple layouts
- Avoid excessive gradients
- Maintain readability

---

## ✅ Use Consistent Components

All pages should use reusable:

- Buttons
- Inputs
- Tables
- Cards
- Modals

from the shared `components/ui` folder.

---

## ✅ Sidebar Design

Use:

- `#C8102E` for active menu
- White icons/text
- Hover effect using `#E63946`

---

## ✅ Dashboard Cards

Use:

- White cards
- Light shadow
- Red icons/highlights
- Gray text

---

## ✅ Tables

Use:

- White background
- Gray borders
- Red action buttons
- Hover row effect using light gray

---

# 📱 UI Theme Goal

The UI should feel:

- Professional
- Medical/Hospital oriented
- Clean
- Modern
- Fast and easy to use

Avoid:

- Overly colorful UI
- Heavy animations
- Complex gradients
- Dark theme initially

---

# 🎯 Final Design Style

## Recommended UI Style

- Bootstrap-based
- Flat design
- Rounded corners (small radius)
- Simple shadows
- Spacious forms
- Responsive layout

---

# 📦 Suggested CSS Variables

```css
:root {
  --primary-red: #C8102E;
  --accent-red: #E63946;
  --white: #FFFFFF;
  --light-gray: #F5F5F5;
  --border-gray: #A2A2A2;
  --text-gray: #6F6F6F;
}
```

