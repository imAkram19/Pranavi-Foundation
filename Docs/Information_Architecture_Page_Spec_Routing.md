# 📘 Pranavi Foundation – Information Architecture, Page Section Specifications & Routing Rules  
(Answer fully in Markdown as per your rule)

---

# 1. 🗺️ INFORMATION ARCHITECTURE (IA)

This defines the **full sitemap**, **page hierarchy**, and **relationships** exactly how the AI IDE will understand it.

- **/** (Root)
  - **Home**
  - **About**
  - **Causes**
    - Causes List (Main)
    - Cause Detail (Dynamic)
  - **Volunteer**
  - **Gallery**
  - **Contact**
  - **Auth**
    - Login / OTP
    - Donor Dashboard
    - Donation History
    - Receipts
    - Profile Settings
  - **Donation**
    - Donate (Embedded inside Cause Detail)
    - Payment Verification
    - Donation Success

## 1.1 Additional Navigation Elements
- Header (global)
- Footer (global)
- Floating WhatsApp button (optional but common for NGOs)

---

# 2. 📄 PAGE SECTION SPECIFICATIONS  
**This is extremely important for the AI IDE.**  
It tells *exactly which components appear on which page and in what order*.

---

# 2.1 🏠 Home Page – Sections & Order

1. **Navigation Bar (global component)**
2. **Hero Section**
   - Title
   - Subtitle
   - CTA Buttons
3. **Impact Statistics Section**
   - 4 Stats Cards
4. **Featured Causes Section**
   - Uses Cause Card component
5. **Special Highlight Campaign**
   - Image + Text + CTA
6. **Transparency Section**
   - Three cards (icons+text)
7. **Volunteer CTA**
8. **Quick Contact Form**
9. **Footer (global component)**

---

# 2.2 📄 About Page – Sections & Order

1. Navigation Bar  
2. Hero Title  
3. Who We Are Section  
   - Title
   - Paragraph  
4. Mission Section  
   - Mission Card  
5. Vision Section  
   - Vision Card  
6. Why We Exist  
   - Paragraph  
7. Team Section  
   - Team Cards Grid  
8. Reports / Download Section  
   - Button  
9. Footer  

---

# 2.3 🧾 Causes Listing Page – Sections & Order

1. Navigation Bar  
2. Page Title  
3. Category Filter Tabs  
4. Causes Grid  
   - Cause Cards  
5. Footer  

---

# 2.4 📍 Cause Detail Page – Sections & Order

1. Navigation Bar  
2. Banner Image  
3. Title  
4. Cause Description  
5. Donation Tier Section  
   - Tier Cards  
   - Custom Amount Input  
   - Donate Button  
6. Recent Donors Section  
   - Donor List  
7. Proof / Gallery Section  
   - Images or Videos  
8. Footer  

---

# 2.5 🤝 Volunteer Page – Sections & Order

1. Navigation Bar  
2. Hero Title  
3. Why Volunteer Section  
4. Benefits List  
5. Volunteer Registration Form  
6. Footer  

---

# 2.6 📸 Gallery Page – Sections & Order

1. Navigation Bar  
2. Gallery Title  
3. Gallery Grid (Images)  
4. Footer  

---

# 2.7 📞 Contact Page – Sections & Order

1. Navigation Bar  
2. Page Title  
3. Contact Info Blocks  
4. Contact Form  
5. Footer  

---

# 2.8 🔐 Login / OTP Page – Sections & Order

1. Navigation Bar  
2. Login Box  
   - Phone/Email Input  
   - OTP Request Button  
3. OTP Verification Box  
4. Footer  

---

# 2.9 🧑‍💼 Donor Dashboard – Sections & Order

1. Navigation Bar  
2. Dashboard Header  
3. Tab Navigation  
   - Donation History  
   - Receipts  
   - Profile Settings  
4. Each Tab Contains:
   - Donation List Cards  
   - Receipt Download Buttons  
   - Profile Update Form  
5. Footer  

---

# 2.10 💳 Donation Success Page – Sections & Order

1. Navigation Bar  
2. Success Icon  
3. “Thank You” Message  
4. Donation Summary Box  
5. CTA Buttons  
6. Footer  

---

# 3. 🧭 ROUTING RULES

Below is the exact routing structure for Next.js (App Router).

---

# 3.1 Root-Level Routes

/ → Home
/about → About
/causes → All Causes
/volunteer → Volunteer
/gallery → Gallery
/contact → Contact
/login → Login/OTP
/dashboard → Donor Dashboard


---

# 3.2 Dynamic Routes

/causes/[id] → Cause Detail Page
/donate/success → Success Page
/donate/verify → Verification Route


### Explanation:
- `[id]` refers to a cause’s unique slug or Supabase ID.
- `/donate/success` is opened after Razorpay checkout.
- `/donate/verify` is used internally for API verification.

---

# 3.3 API Routes (for Next.js API handlers)

/api/razorpay/order → Create Razorpay order
/api/razorpay/verify → Verify payment signature
/api/razorpay/webhook → Razorpay → Site backend

/api/causes → Get all causes
/api/causes/[id] → Get cause detail
/api/contact → Contact form submissions


---

# 3.4 Navigation Flow Rules

- Clicking a Cause Card → `/causes/[id]`  
- Clicking Donate Button → opens Razorpay → redirect → `/donate/success`  
- Login required for dashboard pages  
- Gallery images do not open lightbox unless needed  
- Volunteer form stays on the same page after submission  

---

# 3.5 Routing Behavior Requirements

### Required:
- Should use **Next.js App Router**  
- Dynamic pages should use:
  - `generateStaticParams` (optional)
  - `fetch` or Supabase client  
- Donation verification must be **server-side**  
- Dashboard must be protected route  

### Optional:
- If using Middleware:
  - Protect `/dashboard` from unauthenticated access  

---

# ✔️ DOCUMENTS COMPLETED

Delivered:
- ✔ Information Architecture  
- ✔ Page Section Specifications  
- ✔ Routing Rules  

If you want next:
- **Next.js folder structure**  
- **API endpoint definitions**  
- **Supabase table presets**  
- **Auto-generation instructions for AntiGravity AI IDE**  
