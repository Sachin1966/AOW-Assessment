# SkillKwiz — Assessment Fixes

Next.js application for **SkillKwiz** (*Skill Assessment Solutions*), updated to address all UI, layout, media, and interactive workflow items requested in the assessment.

## Summary of Fixes

1. **Header & Logo Visibility** (`components/site-header.tsx`)
   - Added the **SkillKwiz** brand name (`#69226F`) and **"How much do you know?"** tagline (`#000000`) alongside `/images/logo.png` inside a high-contrast white badge in both mobile and desktop navigation bars.
   - Adjusted navbar width so all links (`Home`, `About Us`, `Services`, `Blog`) stay aligned on a single row.

2. **Hero & 4-Slide Banner Carousel** (`app/page.tsx`, `components/letter-carousel.tsx`)
   - Added top clearance (`pt-24`) and `overflow-x-hidden` on the homepage so hero content and banner slides never intersect the fixed header.
   - Added `pointer-events-none` to the decorative `call-center.png` overlay so the **Get Started** button is clickable.
   - Updated all 4 slides (`SKILL`, `QUIZ`, `LEARN`, `HIRE`) in `LetterCarousel` with proper height (`h-[380px] md:h-[440px]`), gradient overlays for text legibility, and `skillkwiz.com`-aligned copy.

3. **Animation Sections** (`components/authenticate-skills-section.tsx`, `components/why-choose-section.tsx`)
   - **Authenticate Skills, Simplify Hiring**: Replaced overlapping stacked cards with a side-by-side animated layout so all 4 images (`skills_1.png`–`skills_4.png`) are clearly visible with floating and hover animations.
   - **Why Choose SkillKwiz?**: Replaced overlapping absolute-positioned tilted cards with a responsive 3-column grid (`Skill Library`, `Secure Testing`, `Flexible Pricing`) so all card content and animated icons are fully readable and smoothly animated.

4. **About Page & Video Player** (`app/about/page.tsx`, `components/about-video-player.tsx`)
   - Fixed horizontal overflow in the **Who We Are ?** section by constraining image widths and adding `overflow-x-hidden`.
   - Replaced the static placeholder `poster` with `AboutVideoPlayer`, loading the actual video frame (`#t=0.5`, `preload="metadata"`) as the thumbnail with an interactive play/pause overlay.

5. **Sign In / Sign Up Section** (`components/login-section.tsx`)
   - Replaced the left-side "SKILL ASSESSMENT LIBRARY" graphic with a light-toned team image (`/images/aboutpage/aboutus_whoweare.png`).
   - Added a **Sign In / Sign Up** mode toggle with Full Name, Email, Password, and Confirm Password fields plus submission feedback.

6. **Blog Page** (`app/blog/page.tsx`)
   - Added `pt-24` header clearance and tightened vertical spacing between blog cards and lower sections.
   - Wired the blue subtitle links on featured blog cards to trigger a `.txt` summary file download on click.

7. **Services Page, Popups & Assets** (`app/services/page.tsx`, `components/schedule-assessment.tsx`, `components/employer-candidate-list.tsx`, `components/employer-profile.tsx`)
   - Fixed missing image paths (`/images/servicespage/services-bg.png` and `/images/homepage/5.png`).
   - Removed the duplicate **Select Testing Centre** dropdown in `ScheduleAssessment` and added a **Thank You!** confirmation popup modal on **Submit**.
   - Wired the **View Report** button on candidate cards in `EmployerCandidateList` to download a `.txt` skill assessment report.

## Getting Started

```bash
npm install --legacy-peer-deps
npm run build
npm run start
```

Open `http://localhost:3000` in your browser. For development mode, run `npm run dev`.
