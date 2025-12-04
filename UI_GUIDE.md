# UI/UX Visual Guide

## 🎨 Color Palette

```
Primary: Blue (#2563eb)
Secondary: Purple (#9333ea)
Background: Slate gradient (#f8fafc to #f1f5f9)
Success: Green (toast notifications)
Error: Red (destructive actions)
Text: Slate (#475569)
```

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  E-Commerce Store                    [User ▼] [🛒 2]        │
├─────────────────────────────────────────────────────────────┤
│  [📦 Products] [🛒 Cart (2)] [📜 Orders]                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [🔍 Search...] [Category ▼]                                │
│                                                               │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                       │
│  │ 💻   │ │ 🖱️   │ │ ⌨️   │ │ 🖥️   │                       │
│  │MacBk │ │Mouse │ │Keybd │ │Displ │                       │
│  │$2499 │ │ $79  │ │ $149 │ │$4999 │                       │
│  │[Add] │ │[Add] │ │[Add] │ │[Add] │                       │
│  └──────┘ └──────┘ └──────┘ └──────┘                       │
│                                                               │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                       │
│  │ 🎧   │ │ 📱   │ │ 📱   │ │ ⌚   │                       │
│  │AirPd │ │iPhon │ │ iPad │ │Watch │                       │
│  │ $249 │ │ $999 │ │$1099 │ │ $399 │                       │
│  │[Add] │ │[Add] │ │[Add] │ │[Add] │                       │
│  └──────┘ └──────┘ └──────┘ └──────┘                       │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 🛒 Cart View

```
┌─────────────────────────────────────────────────────────────┐
│  🛒 Shopping Cart                        [Clear Cart]        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ 💻  MacBook Pro 16"        [-] 2 [+] [🗑️]  $4999.98  │  │
│  │     $2499.99 each                                      │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ 🖱️  Magic Mouse            [-] 1 [+] [🗑️]    $79.00  │  │
│  │     $79.00 each                                        │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    Subtotal: $5078.98                  │  │
│  │              [💳 Proceed to Checkout]                  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 📜 Order History View

```
┌─────────────────────────────────────────────────────────────┐
│  📜 Order History                                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ order-1733295600000              [Completed]          │  │
│  │ Dec 4, 2025 at 3:30 PM                                │  │
│  │                                                        │  │
│  │ MacBook Pro 16" x2                          $4999.98  │  │
│  │ Magic Mouse x1                                $79.00  │  │
│  │                                                        │  │
│  │ Total: $5078.98                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ order-1733209200000              [Completed]          │  │
│  │ Dec 3, 2025 at 9:00 AM                                │  │
│  │                                                        │  │
│  │ iPhone 15 Pro x1                             $999.00  │  │
│  │ AirPods Pro x1                               $249.00  │  │
│  │                                                        │  │
│  │ Total: $1248.00                                       │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 💳 Checkout Modal

```
        ┌─────────────────────────────────┐
        │  Checkout                   [×] │
        ├─────────────────────────────────┤
        │                                 │
        │  Order Summary                  │
        │  ┌───────────────────────────┐  │
        │  │ MacBook Pro 16" x2        │  │
        │  │                 $4999.98  │  │
        │  │                           │  │
        │  │ Magic Mouse x1            │  │
        │  │                   $79.00  │  │
        │  │                           │  │
        │  │ ───────────────────────── │  │
        │  │ Total:          $5078.98  │  │
        │  └───────────────────────────┘  │
        │                                 │
        │     [Cancel] [💳 Place Order]  │
        └─────────────────────────────────┘
```

## 🎯 Interactive Elements

### Buttons
- **Primary**: Blue gradient, white text
- **Outline**: Border only, hover fill
- **Destructive**: Red, for delete actions
- **Icon**: Square, icon only

### Inputs
- **Search**: With search icon and clear button
- **Number**: Quantity input with validation
- **Select**: Dropdown with chevron icon

### Cards
- **Product Card**: Hover lift effect, shadow
- **Cart Item**: Border, rounded, padding
- **Order Card**: Nested card structure

### Badges
- **Count**: Small circle, absolute positioned
- **Category**: Secondary color, rounded
- **Status**: Green for completed

## 🎭 States

### Empty States
```
        ┌─────────────────────────────────┐
        │                                 │
        │          🛒 (large icon)        │
        │                                 │
        │      Your cart is empty         │
        │                                 │
        │      [Start Shopping]           │
        │                                 │
        └─────────────────────────────────┘
```

### Loading States
- Buttons disabled with opacity
- Spinner icons (optional)
- Skeleton screens ready

### Error States
```
        ┌─────────────────────────────────┐
        │  ⚠️ Something went wrong        │
        │                                 │
        │  Failed to load cart            │
        │                                 │
        │      [Reload Page]              │
        └─────────────────────────────────┘
```

## 🔔 Toast Notifications

```
┌─────────────────────────────────┐
│ ✅ MacBook Pro 16" added to cart│
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ ✅ Order placed successfully!   │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ ❌ Failed to add item            │
└─────────────────────────────────┘
```

## 📱 Responsive Breakpoints

### Mobile (< 768px)
- Single column product grid
- Stacked cart items
- Full-width buttons
- Collapsed navigation

### Tablet (768px - 1024px)
- 2-column product grid
- Side-by-side cart layout
- Optimized spacing

### Desktop (> 1024px)
- 4-column product grid
- Full feature display
- Maximum width container
- Hover effects enabled

## 🎨 Animation & Transitions

- **Hover**: Scale 1.02, shadow increase
- **Click**: Scale 0.98 feedback
- **Toast**: Slide in from top-right
- **Modal**: Fade in with backdrop
- **Tab Switch**: Smooth content transition

## 🌈 Gradient Usage

### Header Title
```css
background: linear-gradient(to right, #2563eb, #9333ea);
-webkit-background-clip: text;
color: transparent;
```

### Background
```css
background: linear-gradient(to bottom right, #f8fafc, #f1f5f9);
```

## 🎯 Accessibility

- Semantic HTML elements
- ARIA labels on icons
- Keyboard navigation support
- Focus visible states
- Color contrast compliance
- Screen reader friendly

## 💡 Best Practices Applied

1. **Consistent Spacing**: 4px base unit
2. **Color Hierarchy**: Primary, secondary, muted
3. **Typography Scale**: Consistent font sizes
4. **Icon Consistency**: Lucide icons throughout
5. **Feedback**: Every action has visual feedback
6. **Error Prevention**: Validation before submission
7. **Progressive Disclosure**: Tabs hide complexity
8. **Empty States**: Guide users to next action
