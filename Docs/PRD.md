# 📘 Product Requirements Document (PRD)
## **Pranavi Foundation – Website**

---

# **1. Overview**

## **1.1 Purpose**
The Pranavi Foundation website will serve as a transparent donation platform enabling users to support verified social causes such as hunger relief, child support, education, animal care, and emergency drives.

## **1.2 Vision**
To create an easy-to-use, emotionally engaging, and high-trust donation experience similar in structure to *thaagam.org*, but fully customized for Pranavi Foundation.

## **1.3 Target Users**
- Individual donors (India & global)
- NGOs & community partners
- Volunteers
- Visitors seeking information about the foundation

---

# **2. Goals**
- Display causes in a visual and accessible way  
- Offer simple donation flows  
- Build trust with transparency features  
- Provide real-time proof of donations  
- Allow users to explore, volunteer, and contact the foundation  
- Mobile-first, fast, modern interface  

---

# **3. Website Architecture**

### **3.1 Sitemap**
- **Home**
- **About Us**
- **Causes**
    - Food Relief
        - Feed a Homeless Person
        - Chicken Biryani
        - Feed a Stray Dog
        - Veg Biryani
        - Egg Biryani
        - Thaali Meals
        - Cow Feeding
    - Education Support
        - School Bag
        - Educate a Child
        - Donate For Education
    - Child Support
        - Egg & Milk
        - Child Care Kit
        - Gift for Children
        - A Pair of Slippers
        - Donate a Sweater
        - Mother Care Kit
        - Bicycle
        - Banana & Milk
        - Hygiene Kit
        - Mosquito Net
    - Animal Welfare
        - Bird House
        - Water Bowl For Birds
    - Events & Festivals
        - Birthday Cake
        - Virtual Cake Cutting Celebration
        - Give a Pongal Kit
    - Other Causes
        - Grocery Kit
        - Blanket
        - Plant a Tree
        - Wheelchair
        - Give a Napkin
        - Tailoring Machine
        - Hearing Aid
        - Dog Collar
- **Volunteer**
- **Gallery**
- **Blog / Updates (optional)**
- **Contact**
- **Login / Donor Dashboard**


---

# **4. Detailed Page Breakdown**

---

# **4.1 Homepage**

## **Hero Banner**
- Full-width banner image
- Foundation tagline
- Main buttons:
  - **Donate Now**
  - **Track Your Donation**
- Subheading explaining mission (1 line)

---

## **Impact Metrics**
Cards with:
- Icon  
- Title  
- Dynamic number  

Metrics:
- Meals Served
- Funds Raised
- Donors Joined
- Active Causes

---

## **Featured Causes Section**
Grid display with card design.  
Each card contains:
- Cause image  
- Cause title  
- Short 1–2 line description  
- Starting donation amount  
- **Donate** button  

Categories showcased:
- Hunger Relief  
- Stray Animal Feeding  
- Education Kits  
- Hygiene Kits  
- Blankets / Essentials  
- Festival Programs  

---

## **Special Highlight Program**
Example:  
🎉 *Celebrate Your Birthday by Feeding People*  

Structure:
- Banner image
- Short description
- **Donate** button

---

## **Transparency Section**
Three trust-building boxes:

- **Donor Recognition**  
  (Your name added to the donor list)

- **Photo Proof**  
  (Images shared after every donation)

- **Video Proof**  
  (Short clips of distribution events)

Each has:
- Icon  
- Title  
- 1–2 line explanation

---

## **Volunteer Call-To-Action**
- Photo background  
- Text encouraging volunteering  
- Button: **Become a Volunteer**

---

## **Quick Contact Form**
Fields:
- Name  
- Email  
- Phone  
- Message  
- Submit button  

---

# **4.2 About Us Page**

## Sections:

### **Who We Are**
Short introduction paragraph

### **Mission**
Bullet list description

### **Vision**
Bullet list description

### **Why We Exist**
Story-driven section (2–3 paragraphs)

### **Our Team**
Grid layout:
- Member photo  
- Name  
- Role  

### **Annual Reports / Transparency Docs**
- Download links (optional)

---

# **4.3 Causes Listing Page**

Displays categories as cards:
- Food Relief  
- Animal Welfare  
- Child Support  
- Education  
- Events  
- Healthcare  
- Other Causes  

Each card includes:
- Icon or image  
- Category title  
- Description (1 sentence)  
- Button: **View Causes**  

---

# **4.4 Individual Cause Detail Page**

## **Header**
- Large banner image  
- Cause name  

## **Cause Explanation**
- Description of the cause  
- What items/services/meals are included  
- Who benefits  

## **Donation Options**
- Predefined tiers (₹100, ₹250, ₹500, etc.)  
- Custom amount input  
- **Donate Now** button  

## **Recent Donor List**
List showing:
- Donor name  
- Amount  
- Time (optional)

## **Proof Section**
Gallery of:
- Photos  
- Videos  
(from previous distributions)

## **Social Share Buttons**
- WhatsApp  
- Instagram  
- Facebook  

---

# **4.5 Volunteer Page**

## Contains:
- Description of volunteering  
- Roles volunteers can take up  
- Impact stories  
- Images from past volunteering events  

## **Volunteer Form**
- Name  
- Email  
- Phone  
- City  
- Message  
- Submit button  

---

# **4.6 Gallery Page**

Grid of photos/videos of:
- Food distribution  
- Animal feeding  
- Child support programs  
- School kit drives  
- Festival events  

Filters (optional):
- Food  
- Education  
- Animals  
- Events

---

# **4.7 Blog / Updates Page (Optional)**

Each blog card:
- Cover image  
- Title  
- Short preview text  
- Read More button

---

# **4.8 Contact Page**

## Contains:
- Phone number  
- WhatsApp button  
- Email address  
- Office address  
- Contact form fields:
  - Name  
  - Email  
  - Message  

Optional:
- Embedded map  

---

# **4.9 Donor Login / Dashboard**

## **Login/Register**
- Email or phone login (OTP)

## **Dashboard Features**
- Donation history  
- Download receipts  
- Saved causes  
- Profile settings  

---

# **5. Functional Requirements**

## **5.1 Donation Functionality**
- Razorpay/Stripe payment gateway  
- Auto-generated receipt  
- Donor acknowledgment  
- Donation success page  

---

## **5.2 Admin Panel**
Admin can:
- Add/edit/delete causes  
- Set donation tiers  
- Upload images/videos  
- Update gallery  
- Manage volunteers  
- View donor list  
- Export transaction reports  

---

## **5.3 General Features**
- SEO optimized  
- Fully responsive mobile design  
- Fast loading with lazy-load images  
- Social media banners & OG tags  
- Secure form validation  

---

# **6. Non-Functional Requirements**

- **Performance:** Page loads <3 seconds  
- **Security:** HTTPS, secure gateway  
- **Accessibility:** WCAG-friendly  
- **Scalability:** Add unlimited causes  
- **Analytics:** Google Analytics / Meta Pixel  

---

# **7. Technical Stack Recommendation**

## **Frontend**
- Next.js / React  
- TailwindCSS  

## **Backend**
- Node.js (Express)  
- Firebase / MongoDB  

## **Payments**
- Razorpay / Stripe  

## **Hosting**
- Vercel (frontend)  
- AWS / Render (backend)

---

# **8. Future Enhancements (Optional)**
- Live donation counter  
- Auto-donation subscription  
- AI-driven distribution reports  
- Donor badges & gamification  

---
