# 🏗️ **Tech Stack – Pranavi Foundation Website**

A modern, scalable, SEO-optimized, high-performance tech stack designed for donation platforms inspired by Thaagam.org.

---

# ✅ **1. Frontend**

## **1.1 Next.js (App Router)**
- Server-Side Rendering (SSR) for SEO  
- Static Site Generation (SSG) for fast loads  
- Built-in routing, API routes, image optimization  
- Perfect for dynamic donation pages and blogs  

## **1.2 React.js**
- Component-driven architecture  
- Reusable UI blocks (cause cards, donation forms, dashboards)  
- Smooth state management & client interactions  

## **1.3 Tailwind CSS**
- Utility-first CSS framework  
- Faster development  
- Fully responsive NGO-style UI  
- Works flawlessly with Next.js & ShadCN  

## **1.4 ShadCN UI (Recommended)**
- Prebuilt Tailwind components  
- Perfect for:
  - Donation modals  
  - Admin dashboard  
  - Volunteer forms  
  - Reusable UI elements  

---

# 🎛️ **2. Backend**

## **2.1 Supabase**
Used for:
- **PostgreSQL Database**  
- **Auth (Email OTP, Magic Links)**  
- **Storage (for gallery, proof images, event photos)**  
- **Row Level Security (RLS) for secure data access**  
- **Edge Functions for backend logic**  

Benefits:
- No server maintenance  
- Integrates easily with Next.js  
- Real-time DB updates if needed  

---

# 🧠 **3. API Layer**

## **3.1 Next.js API Routes**
Used for:
- Creating Razorpay orders  
- Verifying payments  
- Processing webhooks  
- Basic CRUD for the frontend  
- Proxy layer for secure requests  

## **3.2 Supabase Edge Functions (Optional)**
Used for:
- Donation confirmation logic  
- Sending receipts  
- Scheduled background jobs  
- High-security backend operations  

---

# 💾 **4. Database**

## **Supabase PostgreSQL**
- Highly reliable relational DB  
- Ideal for structured NGO data  
- Tables include:
  - donors  
  - donations  
  - causes  
  - categories  
  - volunteer_requests  
  - gallery  
  - admin_users  

---

# 📸 **5. Storage**

## **Supabase Storage**
Used for:
- Cause thumbnails  
- Donation-proof photos  
- Gallery albums  
- Event photos  
- Volunteer pictures  

Supports:
- Public + private buckets  
- Signed URLs  

---

# 💳 **6. Payments**

## **Razorpay**
- UPI / Cards / Wallet / Netbanking  
- Perfect for India-based donations  
- Next.js API integration  
- Webhook for "donation success" confirmation  

---

# 🚀 **7. Deployment & Hosting**

## **Frontend → Vercel**
- Ideal for Next.js  
- Fast CDN  
- Zero-config deployments  
- Built-in analytics  

## **Backend + DB → Supabase Cloud**
- Handles DB, Auth, Storage, API  
- Highly scalable  

---

# 📈 **8. Analytics & Tracking**

- Google Analytics (GA4)  
- Vercel Analytics  
- Meta/Facebook Pixel (for retargeting donors)  

Optional:
- Hotjar for user session recording  

---

# 🔒 **9. Security**

- HTTPS everywhere  
- Razorpay secure payments  
- Supabase Row Level Security (RLS) policies  
- Next.js API route validation  
- Rate limiting on donation APIs  

---

# ✨ **10. Dev Tools**

- TypeScript (recommended)  
- ESLint + Prettier  
- GitHub for version control  
- Vercel CI/CD  
- Supabase CLI (for migrations)

---

# 🧱 **Final Tech Stack Summary**

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js, React.js, Tailwind CSS, ShadCN UI |
| **Backend** | Supabase (Auth, DB, Storage, Edge Functions) |
| **API** | Next.js API Routes |
| **Database** | Supabase PostgreSQL |
| **Storage** | Supabase Storage |
| **Payments** | Razorpay |
| **Deployment** | Vercel (frontend), Supabase Cloud (backend) |
| **Analytics** | GA4, Vercel Analytics, Meta Pixel |

---
