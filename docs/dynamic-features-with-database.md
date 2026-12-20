# LLM Axis — Features Possible After Adding a Database

**Document purpose:** Clear list of features we can build once the website becomes dynamic (database + server APIs), based on what LLM Axis already sells today.

**Today (without a database):**
- Marketing website (home, learning, blogs, prompts, careers, hire, contact)
- Lead forms saved mainly in **Google Sheets**
- One-time **Razorpay** payment for enrollment
- Content (blogs, prompts, careers, images, PDFs) stored as **static files in the project**
- No login, no student portal, no course access control, no certificates

**What a database unlocks:** Remember users, purchases, progress, files, chats, and business data permanently — and show each person only what they should see.

> **Important setup note:** To use a real database properly, the site should move away from pure static export (`output: "export"`) so login, payments, uploads, and APIs work reliably in production.

---

## 1. Accounts & identity

1. **User sign up & sign in** — email/password, Google/GitHub login, OTP login.
2. **User profile** — name, phone, country, education, career goal, resume.
3. **Roles** — Student, Mentor, Admin, Recruiter/Company, Career applicant.
4. **Password reset / email verify / phone verify**.
5. **Account security** — 2FA, login history, session revoke (“log out everywhere”).
6. **Single student dashboard** — one place for courses, payments, certificates, chats, referrals.

---

## 2. Purchases, access & time-limited content

7. **Buy courses / programs online** — map Razorpay payments to a real order in the database.
8. **User-specific content** — after payment, unlock only that user’s purchased program.
9. **Access for a fixed period** — e.g. 12 weeks, 6 months, or lifetime; auto-expire.
10. **Batch-based access** — join Batch A / Batch B with start and end dates.
11. **Installments / EMI tracking** — partial payments, due dates, reminders.
12. **Coupons & discounts** — referral codes, early-bird, student discount, corporate codes.
13. **Invoices & receipts** — GST-ready invoice download, payment history.
14. **Refunds & cancellations** — status in DB + refund policy workflow.
15. **Waitlist / seat limit** — stop enrollment when a batch is full.
16. **Corporate / bulk seats** — company buys N seats and assigns employees.

---

## 3. Learning platform (LMS)

17. **Course curriculum in database** — modules, lessons, videos, assignments (not hardcoded pages).
18. **Lesson unlock rules** — unlock next module only after previous is done.
19. **Progress tracking** — % complete, last lesson watched, time spent.
20. **Video watch history** — resume from last position.
21. **Assignments & submissions** — upload project files; mentor grades them.
22. **Quizzes & assessments** — score, attempts, pass mark.
23. **Project roadmap (real)** — today’s learning roadmap becomes live checklists, not display-only.
24. **Attendance for live classes** — mark present / absent.
25. **Recorded session library** — recordings available only to enrolled students.
26. **Resources vault** — notes, decks, datasets, code repos per module.
27. **Deadlines & reminders** — email/WhatsApp when assignment or class is due.
28. **Completion rules** — define what “course completed” means for certificate eligibility.

---

## 4. Online certificates

29. **Auto certificate generation** — PDF with name, course, date, unique ID.
30. **Certificate verification page** — anyone can check `llmaxis.in/verify/XXXX` is real.
31. **Shareable certificate links** — LinkedIn-ready certificate URL.
32. **Certificate templates per program** — different design for each course/batch.
33. **Revoke / re-issue** — admin can fix name typos or revoke if needed.
34. **Digital badge** — optional Open Badge / skill badge for portfolios.

---

## 5. Mentors, doubt sessions & chats

35. **Mentor directory** — mentor profile, skills, available slots.
36. **1:1 doubt booking** — student books a slot; calendar sync.
37. **Live personal doubt sessions** — Zoom/Meet link stored per booking.
38. **In-app chat (student ↔ mentor)** — message history saved in DB.
39. **Group batch chat / community channels** — per batch discussion.
40. **Doubt ticket system** — raise ticket → assign mentor → resolve with SLA.
41. **Office hours queue** — join a live Q&A queue.
42. **Session notes & follow-ups** — mentor writes summary after each call.
43. **Rating & feedback** — students rate mentors/sessions.
44. **Mentor payouts / session logs** — hours taught, sessions completed (for ops).

---

## 6. Referrals & growth

45. **Referral codes per user** — unique link like `llmaxis.in/r/ANITA20`.
46. **Referral tracking** — who invited whom, and whether they paid.
47. **Rewards** — discount, cashback, free month, merch, wallet credit.
48. **Multi-level / affiliate partners** — college ambassadors, creators, agencies.
49. **Referral dashboard** — clicks, signups, paid conversions, earnings.
50. **Fraud checks** — block self-referral / duplicate accounts.

---

## 7. Content management (stop editing code for content)

51. **Blog & roadmap CMS** — create/edit articles in an admin panel (replace markdown-only workflow).
52. **Prompt library CMS** — add/edit/search prompts without redeploying JSON.
53. **Careers CMS** — post/close jobs, manage applications in one place.
54. **Events CMS** — revive `/events` with real listings, capacity, tickets.
55. **Program & pricing CMS** — change fees, offers, batch dates from admin.
56. **FAQ / testimonials CMS** — update social proof without developers.
57. **Draft → review → publish** — content approval workflow.
58. **Scheduled publishing** — auto-publish blog/prompt at a set time.
59. **SEO fields in CMS** — title, description, canonical, schema per page.

---

## 8. Files, images, PDFs & media efficiency

> Best practice: store **file metadata in the database**, and store the actual files in **cloud storage + CDN** (not inside the website build). That makes the site lighter and faster.

60. **Move images out of `public/` into cloud storage** — blogs, careers, UI assets served via CDN.
61. **Brochure / PDF delivery from storage** — versioned PDFs; track who downloaded.
62. **Secure private files** — recordings, assignments, resumes only for logged-in users.
63. **Resume uploads for job assistance / careers** — real file upload (today only a URL string).
64. **Assignment / project file uploads**.
65. **Certificate PDF storage**.
66. **Image optimization pipeline** — auto WebP/AVIF, sizes, lazy delivery.
67. **Faster website** — smaller deploys, cacheable media, less static baggage in the repo.
68. **Virus scan / file type limits** — safer uploads.

---

## 9. Leads, CRM & sales (replace many Google Sheets)

69. **Unified lead database** — inquiry, brochure, counselling, community, partnership, hire, business enquiry, careers — one CRM.
70. **Lead status pipeline** — New → Contacted → Counselling → Paid → Onboarded.
71. **Auto-assign sales owners** — round-robin to counselors.
72. **Follow-up reminders** — “call again tomorrow”.
73. **WhatsApp / email campaign sync** — connect Brevo/CRM from one contact record.
74. **Duplicate detection** — same phone/email doesn’t create 5 lead rows.
75. **Source tracking** — which ad, blog, referral, or page created the lead.
76. **Notes & call logs** on every lead.
77. **Convert lead → student** in one click after payment.

---

## 10. Hire talent & careers (marketplace-style)

78. **Candidate profiles** — skills, projects, certificates, availability.
79. **Company accounts** — companies post roles and shortlist talent.
80. **Application tracking** — Applied → Screening → Interview → Offer.
81. **Job matching** — match students who finished AI program to open roles.
82. **Interview scheduling** between company and candidate.
83. **Talent shortlists** for the Hire Talent page (curated by admin).

---

## 11. Community & engagement

84. **AI community membership** — paid/free tiers stored in DB (beyond a sheet + invite link).
85. **Announcements feed** — push updates to enrolled students.
86. **Discussion forums / Q&A threads** under lessons.
87. **Leaderboards** — project completion, quiz scores, referral leaders.
88. **Bookmarks & favorites** — save prompts, blogs, lessons.
89. **Comments on blogs** (moderated).
90. **Newsletter preferences** — which topics each user wants (AI news and more).

---

## 12. Analytics (website + business + learning)

91. **Admin analytics dashboard** — signups, payments, revenue, refunds.
92. **Funnel analytics** — visit → brochure → counselling → checkout → paid.
93. **Course analytics** — which lessons drop-off, completion rate by batch.
94. **Mentor analytics** — response time, ratings, sessions/week.
95. **Content analytics** — top blogs/prompts that convert to leads.
96. **Cohort / batch reports** — Batch 12 performance vs Batch 11.
97. **Geographic & pricing analytics** — country-wise enrollments (extends current geo pricing).
98. **Ad ROI** — Meta/Google spend vs paid students (first-party data).
99. **Student health score** — inactive students for retention outreach.
100. **Export reports** — CSV/Excel for finance and management.

*(Keep Google Analytics / Meta Pixel for marketing; database analytics covers business truth.)*

---

## 13. Payments & finance ops

101. **Order ledger** — every Razorpay order/payment/failure stored durably.
102. **Failed payment recovery** — retry link / abandoned cart emails.
103. **Multi-product catalog** — programs, events, community, mentorship packs.
104. **Wallet / credits** — referral rewards applied at checkout.
105. **Finance exports** — daily settlement vs Razorpay payouts.
106. **Tax fields** — GSTIN, invoice series, country tax rules.

---

## 14. Admin & operations panel

107. **Admin console** — manage users, courses, leads, jobs, content, payments.
108. **Mentor console** — see assigned students, doubts, submissions.
109. **Sales console** — only their leads and follow-ups.
110. **Audit logs** — who changed price, access, or certificate.
111. **Feature flags** — turn new features on for a small group first.
112. **Support tickets** — help desk for students.

---

## 15. Personalization & recommendations

113. **Personalized home/dashboard** — “Continue learning”, next live class, pending dues.
114. **Recommended prompts / blogs** based on role (student, developer, marketer).
115. **Learning path suggestions** after a skills quiz.
116. **Job recommendations** matched to completed modules/certificates.

---

## 16. Communication automation

117. **Transactional emails** — welcome, payment success, class reminder, certificate issued.
118. **WhatsApp templates** — enrollment confirm, session link, deadline nudges.
119. **In-app notifications** — bell icon for messages, grades, announcements.
120. **Drip onboarding** — day 1 / day 3 / day 7 guidance after joining.

---

## 17. Trust, compliance & quality

121. **Consent & preference center** — marketing vs essential emails (beyond cookie banner).
122. **Data export / delete account** — privacy-policy friendly user rights.
123. **Plagiarism / integrity checks** for assignments (optional tools).
124. **Access revocation** — instant lock if payment disputed or policy violated.
125. **Backup & disaster recovery** — database backups (Sheets cannot do this well).

---

## Suggested build order (simple roadmap)

| Phase | Goal | Example features |
|------:|------|------------------|
| **A** | Foundation | Database + remove pure static export + Auth (signup/login) |
| **B** | Money & access | Orders, paid course unlock, time-limited access, invoices |
| **C** | Learning | Lessons, progress, assignments, recordings |
| **D** | Certificates & mentors | Certificates, doubt booking, chat |
| **E** | Growth | Referrals, CMS for blogs/prompts/careers, media CDN |
| **F** | Scale | Full CRM, hire marketplace, deep analytics, automation |

---

## What stays valuable even after going dynamic

- Public marketing pages (home, learning, blogs, prompts) can remain fast and SEO-friendly.
- Razorpay, Brevo, Google/Meta analytics can stay — the database becomes the **system of record**.
- Google Sheets can be retired gradually once CRM + payments live in the database.

---

## One-line summary

**With a database, LLM Axis can grow from a lead-generation website into a full AI learning platform:** accounts, paid access, progress, certificates, mentors, referrals, CMS, secure media, CRM, and real business analytics.
