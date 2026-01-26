# 🎨 Pranavi Foundation – Detailed Design Document  
(Structured fully in Markdown as per your rule)

---

# 1. 🎯 Design Philosophy

The design should reflect:
- Trust  
- Transparency  
- Humanity  
- Impact  

Inspired by **thaagam.org**, the UI will be clean, emotional, and visually powerful with strong imagery and bold CTAs.

---

# 2. 🎨 Theme & Color System (USE THESE COLORS ONLY)

These theme tokens **must be used everywhere** in the UI.  
In the Design Doc below, when titles say “use primary color,” refer to these.

## 2.1 Color Tokens

| Role | Token | Hex | Usage |
|------|--------|------|---------|
| Primary | `--primary` | `#000000` | Titles, navigation text, important headings |
| Secondary | `--secondary` | `#E23D28` | Main CTA buttons, highlight elements |
| Accent | `--accent` | `#F9A826` | Secondary buttons, hover effects |
| Background Light | `--bg-light` | `#FFFFFF` | Sections, cards, hero text overlay |
| Background Gray | `--bg-gray` | `#F5F5F5` | Footers, background blocks, info sections |
| Text Dark | `--text-dark` | `#333333` | Body text |
| Text Light | `--text-light` | `#FFFFFF` | Button text, overlays |

---

# 3. 📐 Global UI Rules (IMPORTANT)

### 3.1 Usage Rules
- **Primary color** is used for all key headings.  
- **Secondary color** is used for all donation-related buttons.  
- **Accent color** appears in hover states and secondary CTAs.  
- **Never introduce new colors.**  
- **Text light** only on dark/secondary backgrounds.  
- **Use background gray** to separate content blocks.

---

# 4. 🏠 Component Designs (ALL PAGES)

---

# 4.1 🧭 Navigation Bar

### Layout:
- Left: Logo  
- Right: Menu Items – `Home | About | Causes | Gallery | Contact | Login`

### Styling:
- Background: `--bg-light`  
- Menu Text: `--primary`  
- Hover State: change text to `--secondary`  
- Login Button: outline version using `--secondary`

---

# 4.2 🖼️ Hero Section (Homepage)

### Structure:
- Full-width hero image  
- Hero Title: **use primary color** OR **white text over darkened image**  
- Subheading: `--text-light`  
- Primary CTA Button:
  - Background: `--secondary`
  - Text: `--text-light`
- Secondary CTA Button:
  - Background: `--accent`
  - Text: `--text-light`

---

# 4.3 📊 Impact Statistics Section

### Layout:
- 4 cards in a row

### Card Styling:
- Background: `--bg-light`
- Number Text: **use primary color**
- Label Text: `--text-dark`
- Icons: `--secondary`

---

# 4.4 🎯 Featured Causes Section

### Grid:
- 3 or 4 cards per row

### Card Style:
- Background: `--bg-light`
- Title Text: **use primary color**
- Price/Donation Text: `--secondary`
- "Donate Now" Button:
  - Background: `--secondary`
  - Text: `--text-light`
- Hover:
  - Shadow + border using `--accent`

---

# 4.5 🎉 Highlighted Campaign Section (Birthday, Special Events)

### Layout:
- Left Image + Right Text

### Styling:
- Title: **primary color**
- Description: `--text-dark`
- Primary CTA: `--secondary`
- Secondary CTA: `--accent`

---

# 4.6 🤝 Transparency Section (3 Blocks)

### Cards:
- Icon: `--secondary`
- Title: **primary color**
- Description: `--text-dark`
- Background: `--bg-gray`

---

# 4.7 🤗 Volunteer CTA Section

### Styling:
- Background: `--bg-gray`
- Title: **primary color**
- Button:
  - Default: `--secondary`
  - Hover: `--accent`

---

# 4.8 📩 Quick Contact Form (Homepage Footer)

### Field Styling:
- Border: `--primary`
- Text: `--text-dark`
- Submit Button:
  - Background: `--secondary`
  - Hover: `--accent`

---

# 5. 📄 About Page

### Sections:
- Who We Are (Title: **primary**)  
- Mission (Title: **primary**)  
- Vision (Title: **primary**)  
- Why We Exist (Paragraphs: `--text-dark`)  
- Team Cards:  
  - Name: **primary**  
  - Role: `--secondary`

### Reports/Links:
- Buttons: `--secondary` with hover `--accent`

---

# 6. 🧾 Causes Listing Page

### Filters:
- Active filter: `--secondary` underline  
- Inactive filter: `--text-dark`

### Category Cards:
- Background: `--bg-light`
- Title: **primary**
- Icon: `--secondary`
- "View All" Button: `--secondary`

---

# 7. 📍 Cause Detail Page

### Header:
- Banner image  
- Title: **primary color**

### Donation Box:
- Border: `--primary`
- Donation Amount:
  - Label: `--text-dark`
  - Highlight/Price: `--secondary`
- Donate Button: `--secondary`
- Webhook/Payment Confirmation UI: `--accent` for success

### Recent Donors:
- Name: `--text-dark`
- Amount: `--secondary`

### Photo/Video Proof Slider:
- Badge Overlay: `--secondary`

---

# 8. 🧑‍🤝‍🧑 Volunteer Page

### Hero Title: **primary**  
### Benefit List: bullets in `--secondary`  
### Form:
- Inputs: border `--primary`
- Button: `--secondary` (hover: `--accent`)

---

# 9. 📸 Gallery Page

### Images:
- Rounded corners  
- Hover overlay:
  - Slight dark tint  
  - Border: `--secondary`

---

# 10. 📰 Blog Page (Optional)

### Card:
- Title: **primary**
- Text Snippet: `--text-dark`
- Read More Link: `--secondary`

---

# 11. ✉️ Contact Page

### Title: **primary**

### Contact Info:
- Icons: `--secondary`
- Text: `--text-dark`

### Form:
- Border: `--primary`
- Button:
  - Background: `--secondary`
  - Hover: `--accent`

---

# 12. 🔐 Donor Login/Dashboard

### Login Form:
- Background: `--bg-light`
- Input Borders: `--primary`
- Submit Button: `--secondary`

### Dashboard:
- Section Titles: **primary**
- Donation Status Tags:
  - Completed: `--secondary`
  - Pending: `--accent`

---

# 13. 🔤 Typography System

| Element | Style | Color |
|---------|--------|---------|
| H1 | Bold | `--primary` |
| H2 | Semibold | `--primary` |
| H3 | Semibold | `--primary` |
| Body | Regular | `--text-dark` |
| Button | Semibold | `--text-light` |

---

# 14. 📦 Tailwind Theme Config (Drop-in Code)

```js
// tailwind.config.js

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#E23D28",
        accent: "#F9A826",
        bgLight: "#FFFFFF",
        bgGray: "#F5F5F5",
        textDark: "#333333",
        textLight: "#FFFFFF",
      }
    }
  }
}
