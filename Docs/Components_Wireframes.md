+-------------------------------------------------------+
| LOGO      Home  About  Causes  Gallery  Contact Login |
+-------------------------------------------------------+
```
**Colors:**
- **Text:** `primary`
- **Hover:** `secondary`
- **Login Button:** Border `secondary`, Background `bg-light`

## 1.2 Footer
```text
---------------------------------------------------------
| Logo | Quick Links | Social Icons | Contact Info      |
---------------------------------------------------------
```
**Colors:**
- **Background:** `bg-gray`
- **Link Color:** `secondary`
- **Text Color:** `text-dark`

---

# 2. 📦 Content Components

## 2.1 Section Title
- **Font:** Bold
- **Color:** `primary`
- **Underline decoration:** `secondary` (optional)

```text
[Title - primary]
---------------- (secondary underline)
```

## 2.2 Paragraph Text
- **Color:** `text-dark`
- **Size:** `md`

> This is a paragraph describing the section.

## 2.3 Primary Button
- **Background:** `secondary`
- **Text:** `text-light`
- **Hover:** `accent`

`[ Donate Now ]`

## 2.4 Secondary Button
- **Background:** `accent`
- **Text:** `text-light`

`[ Learn More ]`

## 2.5 Card Container
```text
+-----------------------------------+
|  Image                            |
|  Title (primary)                  |
|  Subtitle (text-dark)             |
|  Price (secondary)                |
|  Button (secondary)               |
+-----------------------------------+
```
- **Background:** `bg-light`
- **Shadow:** subtle

## 2.6 Input Field
```text
[ Label ]
[ Input Box ]
```
- **Border:** `primary`
- **Text:** `text-dark`
- **Focus Border:** `secondary`

## 2.7 Stats Box
```text
+------------------+
| ICON             |
| 40000+           |
| Meals Served     |
+------------------+
```
- **Number:** `primary`
- **Label:** `text-dark`
- **Icon:** `secondary`

## 2.8 Icon with Caption
- **Icon:** `secondary`
- **Caption:** `text-dark`

## 2.9 Gallery Image Block
```text
+----------------------------+
| Image                      |
| Hover: dark overlay        |
| Border on hover: secondary |
+----------------------------+
```

---

# 3. 📦 Donation Components

## 3.1 Donation Tier Box
```text
+----------------------------+
| ₹ Amount (secondary)       |
| Description (text-dark)    |
+----------------------------+
```
- **Border:** `primary`
- **Selected State:** border `secondary`

## 3.2 Donation Summary Box
```text
+----------------------------+
| Title (primary)            |
| Price (secondary)          |
| Button (secondary)         |
+----------------------------+
```

## 3.3 Donor List Entry
- **Donor Name:** `text-dark`
- **Amount:** `secondary`

---

# 4. 🧰 Utility Components

## 4.1 Tag/Badge
- **Label:** `[ COMPLETED ]`
- **Background:** `secondary`
- **Text:** `text-light`

## 4.2 Divider Line
- **Color:** `bg-gray`

## 4.3 Breadcrumbs
- **Format:** `Home > Causes > Feed a Child`
- **Text:** `text-dark`
- **Active:** `secondary`

---

# 🗂️ Wireframes (Page-by-Page)

## 5. 🏠 Homepage Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| HERO SECTION                                          |
| [Title-primary]                                       |
| [Subtitle-text-light]                                 |
| [Donate-secondary] [Track Donation-accent]            |
---------------------------------------------------------
| STATS SECTION                                         |
| [Stat][Stat][Stat][Stat]                              |
---------------------------------------------------------
| FEATURED CAUSES                                       |
| [Card][Card][Card][Card]                              |
---------------------------------------------------------
| SPECIAL CAMPAIGN                                      |
| [Image]  [Title-primary + CTA-secondary]              |
---------------------------------------------------------
| TRANSPARENCY BLOCKS                                   |
| [Icon+Title][Icon+Title][Icon+Title]                  |
---------------------------------------------------------
| VOLUNTEER CTA (bg-gray)                               |
| [Title-primary] [Button-secondary]                    |
---------------------------------------------------------
| CONTACT FORM                                          |
| [Form fields] [Submit-secondary]                      |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 6. 📄 About Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| HERO TITLE (primary)                                  |
---------------------------------------------------------
| WHO WE ARE                                            |
| [Paragraph-text-dark]                                 |
---------------------------------------------------------
| MISSION & VISION                                      |
| [Mission Card] [Vision Card]                          |
---------------------------------------------------------
| OUR STORY                                             |
| [Paragraph-text-dark]                                 |
---------------------------------------------------------
| TEAM SECTION                                          |
| [Profile][Profile][Profile][Profile]                  |
---------------------------------------------------------
| REPORT DOWNLOAD                                       |
| [Button-secondary]                                    |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 7. 🧾 Causes Listing Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| FILTER TABS                                           |
| [Food][Child][Animals][Events][Others]                |
| Active = secondary, Inactive = text-dark              |
---------------------------------------------------------
| CAUSE GRID                                            |
| [Card][Card][Card][Card]                              |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 8. 📍 Cause Detail Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| HERO IMAGE + TITLE-primary                            |
---------------------------------------------------------
| DONATION BOX                                          |
| [Tiers][Custom Input][Donate-secondary]               |
---------------------------------------------------------
| DESCRIPTION                                           |
| [Text-dark]                                           |
---------------------------------------------------------
| RECENT DONORS                                         |
| [Donor - Amount]                                      |
---------------------------------------------------------
| GALLERY / PROOF                                       |
| [Image][Image][Image]                                 |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 9. 🤝 Volunteer Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| HERO TITLE (primary)                                  |
---------------------------------------------------------
| WHY VOLUNTEER                                          |
| [Text-dark]                                           |
---------------------------------------------------------
| BENEFITS LIST                                         |
| - Bullet-secondary                                    |
---------------------------------------------------------
| FORM                                                  |
| [Input-primary] [Submit-secondary]                    |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 10. 📸 Gallery Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| GALLERY GRID                                          |
| [IMG][IMG][IMG][IMG]                                  |
| Hover: overlay + border-secondary                     |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 11. 📞 Contact Page Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| CONTACT TITLE (primary)                               |
---------------------------------------------------------
| CONTACT INFO BLOCKS                                   |
| [Phone-secondary] [Email-secondary] [Address]         |
---------------------------------------------------------
| FORM                                                  |
| [Name][Email][Message][Submit-secondary]              |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
```

## 12. 🔐 Donor Login / Dashboard Wireframe
```text
---------------------------------------------------------
| NAVBAR                                                |
---------------------------------------------------------
| LOGIN FORM                                            |
| [Email/Phone] [OTP] [Submit-secondary]                |
---------------------------------------------------------
| DASHBOARD                                             |
| [Donation History] [Receipts] [Profile]               |
---------------------------------------------------------
| DONATION CARDS                                        |
| [Amount-secondary][Status Badge]                      |
---------------------------------------------------------
| FOOTER                                                |
---------------------------------------------------------
