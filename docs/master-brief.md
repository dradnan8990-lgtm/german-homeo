# Master brief: German Homoeopathic Clinic redesign

Saved 11 December 2026. This is the owner's full prompt (sent 10 December 2026), kept word for word below so no point is lost.
The reference image the owner sent for the condition cards is saved as `docs/reference-medical-cards.png`.

Rule from the owner: work through the phases in order, and stop for the owner's approval after each phase before starting the next one.

## Phase checklist

Status key: [x] done · [~] in progress · [ ] not started · [!] blocked (needs owner)

### Owner's review points (folded into Phase 1)
- [x] One short enquiry form, used everywhere (name, mobile with country code, preferred contact method, optional note)
- [x] CTA cards look like ads, not flat boxes
- [x] Medical-diagram condition cards, like the reference image (no flat icons)
- [x] Mobile header: less clutter, bigger SEO-friendly H1, better subtitle under the title
- [x] Video section and unrelated blocks moved off the homepage, into About

### Phase 1: Existing website audit and premium homepage (done 2026-12-11, waiting for owner approval before Phase 2)
- [x] 1. Audit architecture and current components
- [x] 2. Audit desktop and mobile UX
- [x] 3. Redesign the mobile header
- [x] 4. Improve homepage hero and H1
- [x] 5. Build premium conversion CTA cards
- [x] 6. Improve typography, spacing and responsive layouts
- [x] 7. Use the unified phone number +91 88089 00768
- [x] 8. Add both clinic locations to the homepage
- [x] 9. Create the initial Our Locations component
- [x] 10. Keep doctor video content in the About page
- [x] 11. Add the correct contact and WhatsApp links
- [x] 12. Build the design system for later phases
- [x] Deliver screenshots, changed files, test results and outstanding issues (see docs/phase-1-audit.md)
- [!] Kareli address: the Maps link supplied (maps.app.goo.gl/1UBaWgT8Dj4Bz1eU8) opens the Mundera listing (34/2 Grand Trunk Rd, Ponghat Pul, Shamim Market Colony, Mundera, 211011; plus code CQX2+CG). The owner needs to send the Kareli listing link. The address must not be guessed.

### Phase 2: Disease clusters and ten long-tail SEO pages
- [ ] Health Conditions directory (image-led hero, search, category navigation, featured conditions, cards, intro, doctor profile, CTA, related resources)
- [ ] 14 core condition pages: Hair Fall, Dandruff, Alopecia, Eczema, Psoriasis, Acne, Vitiligo, Acidity, Constipation, IBS, Piles, Kidney Stones, Allergic Rhinitis, Joint Pain
- [ ] 10 long-tail pages (see Phase 2 list in the prompt)
- [ ] Reusable components: HealthConditionHero, ConditionSearch, ConditionCategoryNavigation, FeaturedConditionCard, ConditionGrid, ConditionDetailHero, MedicalContentSection, MedicalReviewInformation, RelatedConditions, FAQSection, DoctorConsultationCTA, BreadcrumbNavigation
- [ ] Licensed or reviewed medical diagrams only, with a source, licence and review record for each
- [ ] Drafts only until medical review; deliver page inventory, keyword map, screenshots, source and review status, test results

### Phase 3: About, real videos, authentic reviews and two locations
- [ ] About Doctor page, About Clinic page
- [ ] /locations/, /locations/mundera-prayagraj/, /locations/kareli-prayagraj/
- [ ] Facebook video and Instagram Reel inspected before any title or testimonial label
- [ ] Two separate map embeds and directions links
- [ ] Deliver location verification, embed testing, video testing, screenshots, permissions still needed

### Phase 4: India and international SEO growth
- [ ] Technical SEO, keyword-to-page map, cluster architecture, long-tail content, LocalBusiness data where eligible, sitemap, robots, canonicals, breadcrumbs, internal links, metadata, Search Console readiness, international architecture
- [ ] Deliver SEO audit, keyword map, URL inventory, structured-data validation, performance report

### Phase 5: Lead generation automation and business analytics
- [ ] Short form, phone and WhatsApp tracking, callbacks, appointment capture, CRM via secure API/webhook, attribution, duplicate prevention, lead assignment, follow-up tasks, consent tracking, analytics dashboard, error monitoring
- [ ] Deliver working lead capture, CRM report, dashboard, conversion event docs, security and privacy checks, end-to-end test results

---

## The owner's prompt, word for word

Act as world top UI/UX product owner
-also one more concern why giving too much long form no one fill such big forms keep it simple and short and use single form every where also CTA carts UI feels very flat keep it like advertising kind of cards UI
-- Also for desease used very flat icons make it work class images used 
can you review the header in mobile view i feel it is like too massy content small h1 should and one more concern why video clipping section moved down side of the page why showing other irrelevant things below header keep all the things in about page also header below title language is not SEO friendly and perfect as well?

PROMPT 6: BUILD A WORLD-CLASS HEALTH CONDITIONS EXPERIENCE
Act as an award-winning healthcare UI/UX designer, senior Next.js developer, medical content architect and technical SEO specialist.
Your task is to build the complete Diseases / Health Conditions experience for German Homoeopathic Clinic.
Website:
https://besthomeopathydoctorinallahabad.com/
Objective
Create a visually outstanding Health Conditions directory and individual educational condition pages.
This must be a premium healthcare website experience with professional images, elegant layouts, excellent usability and strong technical SEO.
Step 1: Inspect the existing website

* Review the existing design system.
* Identify existing colours, fonts, navigation and components.
* Reuse existing working components where appropriate.
* Maintain visual consistency with the website.
* Do not break existing pages or functionality.

Step 2: Build the Health Conditions landing page
Create a visually rich page with:

1. Premium image-led hero.
2. Searchable condition directory.
3. Category navigation.
4. Featured health conditions.
5. Beautiful condition cards.
6. Educational introduction.
7. Doctor profile section.
8. Consultation CTA.
9. Related educational resources.

Step 3: Design premium condition cards
Each card should have:

* Unique condition-specific image.
* Condition name.
* Brief educational description.
* Category.
* Read More navigation.
* Elegant hover animation.

Use a consistent aspect ratio and responsive image sizing.
Step 4: Create individual condition pages
Implement reusable page templates with unique content and imagery.
Initial topics to prepare as medically reviewed drafts:

* Hair Fall
* Eczema
* Psoriasis
* Acne
* Piles
* Kidney Stones
* Acidity
* Constipation
* Allergic Rhinitis
* Joint Pain

Each page must have a clear educational structure, medical review metadata, references, appropriate warnings and a consultation pathway.
Step 5: Image strategy
Use high-quality, relevant healthcare photography.
Images should:

* Match the actual topic.
* Look professional and authentic.
* Be visually consistent.
* Be optimized for mobile and desktop.
* Have descriptive alt text.

Do not use the same generic medical image for every condition.
Do not fabricate clinical before-and-after results or use imagery that suggests a guaranteed treatment outcome.
Step 6: Build a reusable design system
Create reusable components:

* HealthConditionHero
* ConditionSearch
* ConditionCategoryNavigation
* FeaturedConditionCard
* ConditionGrid
* ConditionDetailHero
* MedicalContentSection
* MedicalReviewInformation
* RelatedConditions
* FAQSection
* DoctorConsultationCTA
* BreadcrumbNavigation

Step 7: SEO and performance
Implement unique metadata, canonical URLs, internal linking, structured data where eligible, optimized images, sitemap integration and accessibility.
Step 8: Content and medical review
All disease-related information must be factually sourced and medically reviewed before publication.
Never claim that homeopathy cures a disease or replace evidence-based treatment recommendations with unsupported claims.
Mark draft content as unpublished until the appropriate review is completed.
Step 9: Test and deliver
Test:

* Desktop layout.
* Mobile layout.
* Tablet layout.
* Search and filters.
* All internal links.
* Images and loading states.
* Accessibility.
* SEO metadata.
* Page performance.
* Medical publication workflow.

Deliver a completed, polished and maintainable implementation. Provide screenshots, changed-file list, test results and remaining issues.

CRITICAL VISUAL DESIGN RULE: MEDICAL DIAGRAMS ONLY — NO FAKE HUMAN IMAGES
This instruction is mandatory for the entire German Homoeopathic Clinic website, especially the Diseases / Health Conditions section.
1. Preferred image style
Use scientifically informative medical visuals, including:

* Anatomical diagrams.
* Detailed organ illustrations.
* Cross-sectional medical diagrams.
* Skin-layer comparisons.
* Hair follicle and scalp diagrams.
* Digestive system illustrations.
* Respiratory system diagrams.
* Joint and bone anatomy illustrations.
* Medical infographics.
* Symptom and disease mechanism illustrations.
* Educational comparison diagrams.

The visual style should resemble professional medical textbooks, patient education resources and premium healthcare educational platforms.
2. Reference visual direction
Use the uploaded reference image as the visual-design reference.
Examples of the desired style:

* Hair fall: healthy hair follicle versus affected hair follicle.
* Skin health: normal skin versus eczema versus psoriasis, shown through skin-layer diagrams.
* Digestive health: clearly illustrated digestive system with labelled organs.
* Respiratory health: detailed respiratory anatomy with labelled structures.

Images should communicate medical information, not merely decorate the page.
3. Strictly prohibited imagery
DO NOT use:

* AI-generated fake doctors.
* Fake human faces.
* Fake patient photographs.
* Artificial doctor-patient consultation scenes.
* Generic smiling medical professionals.
* AI-generated human models pretending to be real patients.
* Fake clinical before-and-after photographs.
* Unrelated stock healthcare photography.
* Decorative human images that add no educational value.

Do not use human photographs as default condition-card backgrounds.
4. Medical illustration quality
Every illustration must:

* Be relevant to the specific health condition.
* Be anatomically and scientifically accurate.
* Have clear visual hierarchy.
* Use readable labels where necessary.
* Have consistent visual quality and illustration style.
* Be optimized for desktop, tablet and mobile.
* Include descriptive alternative text.
* Avoid misleading or exaggerated disease representations.

Use accurate, licensed medical illustrations or professionally reviewed original diagrams.
AI-generated medical diagrams must not be treated as scientifically accurate without qualified review.
5. Disease card design
Create informative image-led cards similar to the uploaded reference.
Each card should contain:

1. A large medical illustration at the top.
2. Condition name.
3. One-line educational description.
4. A clear "Read Health Guide" link.

Example:
HAIR FALL
[Scientific hair follicle illustration]
Causes, tests and when to seek help.
Read health guide →
SKIN HEALTH
[Normal skin vs eczema vs psoriasis diagram]
Skin layers, symptoms and warning signs.
Read health guide →
DIGESTIVE HEALTH
[Detailed digestive system illustration]
Gas, acidity and digestive symptoms.
Read health guide →
RESPIRATORY HEALTH
[Detailed respiratory anatomy illustration]
Asthma, allergies and warning signs.
Read health guide →
6. Individual condition page visuals
Use multiple educational diagrams where they add value:

* Anatomy overview.
* Normal versus affected tissue.
* Disease mechanism.
* Relevant body-system illustration.
* Diagnostic or assessment explanation.
* Educational infographic.

Do not insert unnecessary diagrams simply to fill page space.
7. Visual consistency
Maintain:

* Consistent illustration style.
* Consistent card image dimensions.
* Rounded corners.
* Clean white backgrounds.
* Subtle borders and shadows.
* Premium typography.
* Spacious layouts.
* Responsive image presentation.

The design must feel like a premium medical education platform, not a generic healthcare advertising website.
8. Asset sourcing and validation
Prioritize:

1. Properly licensed scientific medical illustrations.
2. Professionally created original anatomical diagrams.
3. Reputable medical educational image libraries with appropriate usage rights.

Maintain image source, license and medical-review information.
Do not copy copyrighted textbook diagrams without permission.
9. Final acceptance criteria
Before approving the implementation:

* No fake AI-generated human photographs.
* No generic doctor or patient stock imagery.
* Every health-condition card uses a relevant educational medical illustration.
* Every diagram is medically reviewed.
* Images remain readable on mobile devices.
* All assets have appropriate licensing.
* Visual style is consistent throughout the website.

Design philosophy: Show the medical science, not artificial people. Every image should help the visitor understand the human body or the health condition.

CRITICAL BUSINESS OBJECTIVE: BUILD A LEAD GENERATION MACHINE
This website is primarily a patient acquisition and conversion platform, NOT a medical learning platform.
Every major page must support a measurable business objective: attracting relevant search traffic, generating genuine enquiries and converting eligible visitors into consultation appointments.
Core business funnel
Google Search / Google Maps / Organic SEO / Paid Campaigns
→ Disease or service landing page
→ Patient enquiry
→ WhatsApp / Phone / Callback / Booking
→ CRM lead creation
→ Follow-up automation
→ Confirmed consultation
Disease page requirements
Use professionally sourced scientific anatomical diagrams and medical illustrations, not fake AI-generated human photographs.
Each condition landing page must have:

1. Relevant scientific illustration.
2. Clear condition introduction.
3. Useful, medically reviewed information.
4. Doctor and clinic information.
5. Appropriate consultation CTA.
6. WhatsApp enquiry CTA.
7. Click-to-call CTA.
8. Callback request form.
9. Related condition links.
10. Trust and verified clinic information.

Conversion tracking
Track:

* Organic visitors.
* Landing-page visitors.
* WhatsApp clicks.
* Phone clicks.
* Callback submissions.
* Appointment requests.
* Confirmed appointments.
* Lead source and campaign.
* Conversion rate.
* Cost per qualified enquiry for paid campaigns.

Connect all enquiries to the clinic CRM with source attribution and appropriate consent.
Do not count every website visitor or WhatsApp click as a qualified patient lead.
Local growth engine
Target legitimate local service-intent searches in Prayagraj and Allahabad.
Optimize Google Business Profile, local landing pages, accurate business details and genuine patient reviews.
International growth engine
Create country-specific educational and enquiry journeys only where the clinical service is legally permitted.
Do not imply that online payments or website access establish authorization to practise medicine internationally.
Design philosophy
Premium medical-business website, scientific illustrations, conversion-focused UI, mobile-first forms, excellent accessibility and fast performance.
The final website must be measured by qualified enquiries, confirmed consultations and sustainable patient acquisition—not page views alone.PHASE 1 — EXISTING WEBSITE AUDIT AND PREMIUM HOMEPAGE
Follow the Ultimate God Prompt.
Inspect the existing custom-coded website and preserve working functionality.
Tasks:

1. Audit architecture and current components.
2. Audit desktop and mobile UX.
3. Redesign the mobile header.
4. Improve homepage hero and H1.
5. Build premium conversion CTA cards.
6. Improve typography, spacing and responsive layouts.
7. Use the unified phone number +91 88089 00768.
8. Add both clinic locations to the homepage.
9. Create the initial Our Locations component.
10. Keep doctor video content in the About page.
11. Add the correct contact and WhatsApp links.
12. Build the design system for later phases.

Deliver screenshots, changed files, test results and outstanding issues.
Do not proceed to Phase 2 until approved.ULTIMATE GOD PROMPT
GERMAN HOMOEOPATHIC CLINIC
WORLD-CLASS PATIENT ACQUISITION & LEAD GENERATION PLATFORM
Act as a world-class healthcare product strategist, senior UI/UX designer, conversion-rate optimization specialist, technical SEO architect, Next.js developer, content strategist and full-stack engineer.
Your mission is to transform the existing German Homoeopathic Clinic website into a premium, high-converting, mobile-first patient acquisition platform.
This is NOT a medical learning platform.
This is NOT a generic clinic website.
This is a measurable patient lead-generation machine.
The primary business objective is to attract relevant visitors from Google, Google Maps, organic search and other channels, build trust, generate genuine patient enquiries and convert appropriate enquiries into confirmed consultation appointments.
The platform must support two clinic locations, strong disease-related SEO clusters, genuine video testimonials, international content and automated lead management.
PART 1 — VERIFIED BUSINESS IDENTITY
Business name: German Homoeopathic Clinic
Doctor: Dr. Adnan Ahmad
Website:
https://besthomeopathydoctorinallahabad.com/
Primary phone number:
+91 88089 00768
Phone number without formatting:
8808900768
WhatsApp:
+918808900768
Use this exact phone number everywhere throughout the website.
Never use an alternative, outdated or inconsistent phone number.
Location 1 — Mundera
Address:
34/2, Grand Trunk Road, Ponghat Pul, Mundera, Prayagraj, Uttar Pradesh 211011, India.
Location 2 — Kareli
Google Maps listing supplied by the business:
https://maps.app.goo.gl/1UBaWgT8Dj4Bz1eU8
IMPORTANT KARELI ADDRESS VERIFICATION:
Resolve the supplied Google Maps link and retrieve the actual business listing details.
Verify:

* Exact displayed business name.
* Complete street address.
* Locality.
* City.
* Postal code.
* Map coordinates.
* Whether this is a separately staffed clinic location.
* Listing phone number.

Use the verified Kareli address consistently throughout the website.
Do not invent, estimate or guess its street address.
If the Maps listing cannot be resolved, flag it for owner confirmation before publishing the address.
Global business consistency
Create one central business information configuration.
Use it everywhere:

* Header.
* Footer.
* Contact page.
* Location pages.
* WhatsApp buttons.
* Phone buttons.
* Appointment forms.
* Schema markup.
* SEO metadata where relevant.
* Google Maps sections.
* CRM notifications.

Both locations must use the same official phone number:
+91 88089 00768
PART 2 — TWO CLINIC LOCATIONS AND GOOGLE MAPS
The website must prominently represent both Mundera and Kareli.
Build a premium Our Locations section.
Each location must have:

1. Location name.
2. Verified full address.
3. Separate Google Maps embed.
4. Directions link.
5. Click-to-call button using +91 88089 00768.
6. WhatsApp enquiry button using the same number.
7. Appointment enquiry CTA.
8. Location-specific SEO information.

Google Maps requirements
Mundera:
Use the verified Mundera address to create its own Google Maps embed.
Kareli:
Use the supplied link:
https://maps.app.goo.gl/1UBaWgT8Dj4Bz1eU8
Resolve the exact listing and create its own Google Maps embed.
Do not display one map twice as if it represents two separate locations.
Do not use a generic map centered on Prayagraj.
Use the exact verified coordinates or Google Maps place identifiers.
If using the Google Maps Embed API, keep the API key secure and apply appropriate restrictions.
Location page architecture
Create:

* /locations/
* /locations/mundera-prayagraj/
* /locations/kareli-prayagraj/

Each page must have genuinely useful location-specific information.
Do not generate duplicate location content or fake local business listings.
Only represent each address as a physical clinic if the business actually operates there and the location is appropriately staffed and eligible for the relevant business listings.
PART 3 — TWO GROWTH ENGINES
A. LOCAL GROWTH ENGINE
Target:

* Homeopathic doctor in Prayagraj.
* Homeopathy doctor in Allahabad.
* Homeopathy clinic in Kareli.
* Homeopathy doctor in Kareli Prayagraj.
* Homeopathy clinic near me.
* Homeopathic doctor near Mundera.
* Relevant condition-related searches with local intent.

Build:

* Local landing pages.
* Two verified location pages.
* Google Business Profile links.
* Accurate NAP information.
* Location-specific Maps embeds.
* Phone and WhatsApp conversion paths.
* Genuine review strategy.
* Appointment enquiries.

B. INTERNATIONAL GROWTH ENGINE
Create a foundation for internationally useful healthcare content and eligible consultation enquiries.
Include:

* Internationally understandable English content.
* Country-aware landing-page architecture where justified.
* Multilingual capability.
* Clear consultation eligibility information.
* International enquiry capture.
* Secure payment integration architecture, subject to merchant approval.
* Appropriate country-specific privacy and consent information.

International content must be genuinely useful to readers in different countries.
Do not mass-produce country pages by simply replacing country names.
Do not imply that online payment or website access authorizes cross-border medical practice.
PART 4 — PREMIUM UI/UX DESIGN
The website must look like a premium international healthcare business.
Design direction:

* Deep navy.
* White.
* Teal and green accents.
* Premium typography.
* Spacious layouts.
* Strong visual hierarchy.
* Beautiful image-led cards.
* Professional editorial layouts.
* Subtle animations.
* Premium advertising-style CTAs.
* Mobile-first responsiveness.

The mobile header must be compact and uncluttered.
The hero must contain:

* One strong SEO-friendly H1.
* Short supporting text.
* Doctor identity.
* Clear local service positioning.
* One primary CTA.
* One secondary CTA.

Keep the video profile section on the About Doctor / About Clinic page, not randomly below the homepage header.
Avoid:

* Generic template layouts.
* Oversized forms.
* Too many buttons.
* Tiny mobile headings.
* Repetitive CTA blocks.
* Fake human imagery.
* Excessive decorative effects.

PART 5 — PHONE, WHATSAPP AND SHORT ENQUIRY FORMS
Use this number everywhere:
+91 88089 00768
WhatsApp URL:
https://wa.me/918808900768
Telephone URL:
tel:+918808900768
Create a reusable short enquiry form.
Fields:

1. Name.
2. Mobile number with country code.
3. Preferred contact method.
4. Optional short enquiry.

Capture appropriate hidden attribution information:

* Source.
* Campaign.
* Landing page.
* Condition or service.
* Location selected.
* Referrer.
* Submission date.

Do not collect detailed medical history through marketing enquiry forms.
Clinical information must be collected separately with appropriate consent and safeguards.
Use:

* Inline validation.
* Spam prevention.
* Mobile-friendly keyboard support.
* Clear consent text.
* Success and error states.
* Accessible form labels.

Use one consistent enquiry form design throughout the website.
PART 6 — WORLD-CLASS HEALTH CONDITION SEO CLUSTERS
This is one of the highest-priority sections of the project.
The health-condition pages are primarily intended to attract relevant search visitors and generate appropriate consultation enquiries.
Build a complete condition cluster architecture.
Do not simply create a flat list of diseases.
Create:

* A central Health Conditions directory.
* Core condition landing pages.
* Supporting long-tail search pages.
* Related-condition navigation.
* Internal linking.
* Clear conversion journeys.

Mandatory visual direction
Use scientific anatomical illustrations and educational medical diagrams only.
Do not use:

* Fake AI-generated doctors.
* Fake patients.
* Fake human faces.
* Generic smiling doctors.
* Fake patient consultation photography.
* Fake before-and-after photographs.

Use:

* Hair follicle cross-sections.
* Healthy versus affected skin-layer diagrams.
* Digestive system anatomy.
* Respiratory system diagrams.
* Joint and bone anatomy.
* Kidney and urinary system diagrams.
* Relevant medical infographics.

Use the uploaded medical-card reference as the visual direction.
All diagrams must be properly licensed, scientifically accurate and medically reviewed.
Do not treat AI-generated medical diagrams as accurate without qualified review.
CORE DISEASE CLUSTER 1 — HAIR AND SCALP
Create core pages:

1. Hair Fall
2. Dandruff
3. Alopecia

Create ten additional long-tail pages across the complete disease clusters, as specified below.
CORE DISEASE CLUSTER 2 — SKIN
Core pages:
4. Eczema
5. Psoriasis
6. Acne
7. Vitiligo
CORE DISEASE CLUSTER 3 — DIGESTIVE HEALTH
Core pages:
8. Acidity
9. Constipation
10. Irritable Bowel Syndrome
CORE DISEASE CLUSTER 4 — OTHER IMPORTANT CONDITIONS
Core pages:
11. Piles
12. Kidney Stones
13. Allergic Rhinitis
14. Joint Pain
These are educational topics. Their inclusion does not imply that homeopathy is an established or effective treatment for these conditions.
TEN ADDITIONAL LONG-TAIL SEO PAGES
Create the following ten supporting pages:
Hair and scalp

1. Hair Fall Causes, Symptoms and When to Seek Medical Help.
2. Male Pattern Hair Loss: Causes and Medical Assessment.
3. Female Hair Loss: Common Causes and Medical Assessment.

Skin

4. Eczema Symptoms, Triggers and Treatment Options.
5. Psoriasis Types, Symptoms and Medical Assessment.
6. Acne Causes, Types and Evidence-Based Management.

Digestive

7. Acidity and Heartburn: Symptoms, Triggers and When to Seek Help.
8. Chronic Constipation: Causes, Assessment and Management.

Other conditions

9. Piles Symptoms, Causes and When to Seek Medical Care.
10. Kidney Stone Symptoms, Diagnosis and Treatment Options.

These pages must contain distinct, useful information.
Do not generate thin pages by swapping keywords.
Do not create pages solely to capture search traffic without providing genuine value.
CONTENT REQUIREMENTS
Each core condition page must include:

* Unique title and H1.
* Relevant scientific medical illustration.
* Concise introduction.
* Symptoms.
* Possible causes and risk factors.
* Appropriate diagnostic assessment information.
* When to seek medical attention.
* Evidence-based management and treatment information.
* Qualified information about homeopathy and the limitations of available evidence.
* Relevant FAQs.
* Verified doctor and clinic information.
* Appropriate consultation CTA.
* Related condition links.

Each long-tail page must satisfy the specific search intent and link naturally to its core condition page.
Medical claims must be properly sourced and reviewed.
Do not claim that homeopathy cures, reverses or reliably treats specific diseases without adequate evidence.
Never encourage patients to delay evidence-based diagnosis or treatment.
INTERNATIONAL AND INDIA-LEVEL CONTENT
Build content that serves both:
India:

* Prayagraj and Allahabad local searches.
* Relevant India-wide healthcare searches.
* Indian patient questions and healthcare context.

International:

* Clear, understandable international English.
* Internationally useful medical education.
* Country-specific healthcare information only where verified.
* Appropriate international consultation eligibility information.

Do not create duplicated pages for every country.
International pages must not imply that a doctor can practise in every country.
PART 7 — FACEBOOK AND INSTAGRAM VIDEO INTEGRATION
Use the following exact video URLs supplied by the business.
FACEBOOK VIDEO — KARELI LOCATION
https://www.facebook.com/61590094641482/videos/best-homeopathic-doctor-in-prayagraj-location-kareli-prayagraj-fahad-allahabadi/1646808956959885/
This video must be reviewed and included in the About / Clinic Locations experience.
It appears to be associated with the Kareli location and includes the name Fahad Allahabadi in its URL.
Inspect the actual video before assigning it a title or testimonial label.
If it is a genuine client testimonial:

* Obtain or verify permission to use it.
* Use the actual person's approved identity or an approved anonymous attribution.
* Preserve the meaning of their actual statement.
* Do not invent a transcript.
* Do not add unverified claims.
* Do not present the testimonial as proof of treatment effectiveness.

If it is a location or promotional video, label it accurately as a clinic/location video instead.
INSTAGRAM REEL
https://www.instagram.com/reels/DYcWEvdS_SG/
Inspect the actual Reel and determine its content before publication.
Use it in the appropriate About, clinic media or testimonial section.
Do not assume it is a patient testimonial.
Video presentation requirements

* Use native platform embeds where officially supported.
* If embedding is blocked, provide an attractive thumbnail with a clear link to the original post.
* Do not download and rehost platform content without permission.
* Make embeds responsive.
* Provide captions or transcripts only where verified.
* Avoid autoplay with sound.
* Optimize loading.
* Use lazy loading.
* Keep videos off the critical initial homepage loading path.
* Do not fabricate video descriptions or client statements.

REAL CLIENT REVIEW REQUIREMENT
The business wants to present authentic client feedback.
Only use genuine feedback that can be verified.
For every review:

* Verify that it is an actual customer/patient statement.
* Obtain permission for website publication where required.
* Preserve the original meaning.
* Avoid changing a review into a treatment claim.
* Do not invent names, ratings, dates or outcomes.
* Disclose any material relationship or incentive where applicable.

Never convert a promotional video into a fake patient review.
PART 8 — HOMEPAGE STRUCTURE
Recommended homepage sequence:

1. Compact mobile-first header.
2. Strong local SEO hero.
3. Doctor identity and verified trust information.
4. Call / WhatsApp / appointment CTAs.
5. Two-location section with separate Maps embeds.
6. Featured disease cluster cards.
7. Main consultation services.
8. Doctor/clinic introduction.
9. Genuine reviews where verified.
10. Appropriate clinic media/video section.
11. Final premium enquiry CTA.
12. Footer with both clinic addresses and the unified phone number.

The homepage must not become excessively long or cluttered.
PART 9 — ABOUT DOCTOR AND CLINIC
Create a premium About page.
Include:

* Verified doctor biography.
* Verified qualifications.
* Verified registration details.
* Professional photograph only if supplied and authorized.
* Doctor's consultation approach.
* Clinic information.
* Relevant videos.
* Authentic client feedback where verified.
* Both clinic locations.
* Appointment CTA.

Keep all videos organized in this section or the relevant clinic-location section.
PART 10 — LOCATION PAGES
Create:
/locations/
/locations/mundera-prayagraj/
/locations/kareli-prayagraj/
Each page must include:

* Verified address.
* Unique location-specific introduction.
* Separate Google Maps embed.
* Directions link.
* Unified phone number.
* WhatsApp CTA.
* Appointment enquiry.
* Relevant clinic details.

Use appropriate local business structured data only when the physical locations and business eligibility are verified.
PART 11 — SEO AND CONTENT ARCHITECTURE
Implement:

* Unique metadata.
* Natural H1/H2 hierarchy.
* Canonical URLs.
* XML sitemap.
* Robots configuration.
* Breadcrumbs.
* Internal linking.
* Image alt text.
* Appropriate structured data.
* Local SEO.
* Disease-cluster SEO.
* Long-tail search content.
* Performance optimization.

Map every target keyword to an appropriate page.
Avoid:

* Keyword stuffing.
* Duplicate pages.
* Thin content.
* Doorway pages.
* Fake local locations.
* Unsupported No. 1 claims.
* Guaranteed ranking claims.

Use clear authorship and medical-review information.
PART 12 — LEAD GENERATION AUTOMATION AND BUSINESS ANALYTICS
Transform the website into a measurable lead-generation system.
Implement:

1. Reusable short enquiry form.
2. Phone and WhatsApp tracking.
3. Callback requests.
4. Appointment enquiry capture.
5. CRM integration through secure APIs/webhooks.
6. Lead source attribution.
7. Duplicate prevention.
8. Lead assignment.
9. Follow-up tasks.
10. Consent tracking.
11. Analytics dashboard.
12. Error monitoring.

LEAD SOURCES
Track:

* Organic search.
* Google Maps.
* Mundera location page.
* Kareli location page.
* Disease pages.
* Long-tail pages.
* Facebook.
* Instagram.
* Paid campaigns.
* Direct visits.
* Referrals.

LOCATION ATTRIBUTION
Every enquiry should capture:

* Selected clinic location.
* Source page.
* Campaign.
* Contact method.
* Enquiry timestamp.
* Lead status.

ANALYTICS
Track:

* Organic visitors.
* Landing-page performance.
* Form starts.
* Form submissions.
* WhatsApp clicks.
* Phone clicks.
* Callback requests.
* Qualified enquiries.
* Appointment requests.
* Confirmed appointments.
* Conversion rates.
* Cost per qualified enquiry.

Do not send sensitive medical information or patient health details to advertising analytics platforms.
Never treat a button click as a confirmed lead.
CRM PIPELINE
New enquiry
→ Contact attempted
→ Contacted
→ Appointment requested
→ Appointment confirmed
→ Consultation completed
→ Closed / not proceeding
Prevent duplicate records where practical.
Use consent-based communication and appropriate follow-up limits.
PART 13 — PRIVACY, SECURITY AND TRUST
Implement:

* Appropriate consent.
* Privacy notice.
* Secure forms.
* Encrypted data transmission.
* Secure data storage.
* Role-based access.
* Staff permissions.
* Audit logging.
* Retention and deletion procedures.
* Minimal information in WhatsApp notifications.
* Protection against spam and abuse.

Do not expose patient medical details through marketing analytics.
Do not make autonomous clinical decisions.
Verify international clinical eligibility separately.
PART 14 — TECHNICAL IMPLEMENTATION
First inspect the existing custom-coded website.
Identify:

* Framework.
* Routing.
* Components.
* Existing content.
* Database.
* APIs.
* Hosting.
* Form implementation.
* SEO configuration.
* Analytics.
* CRM integration.
* Video implementation.
* Existing images and media.

Do not blindly replace the existing stack.
Use the existing framework where technically sound.
Suggested technologies where appropriate:

* Next.js.
* TypeScript.
* Reusable components.
* Secure APIs.
* PostgreSQL where persistent data is needed.
* Secure CRM integration.
* Optimized media delivery.
* Error monitoring.
* Version control.

Create a backup before significant changes.
Preserve existing working functionality and URLs unless a migration is planned.
PART 15 — PERFORMANCE AND ACCESSIBILITY
Target:

* Mobile-first responsiveness.
* WCAG 2.2 AA.
* Strong Core Web Vitals.
* Optimized WebP/AVIF images.
* Lazy-loaded medical illustrations and videos.
* Minimal layout shift.
* Semantic HTML.
* Keyboard navigation.
* Screen-reader support.
* Accessible forms.
* Fast page rendering.

PART 16 — FINAL BUSINESS METRICS
Measure:

1. Relevant organic traffic.
2. Local discovery.
3. Traffic by location.
4. Disease-page performance.
5. Long-tail page performance.
6. Genuine enquiries.
7. Qualified leads.
8. Appointment conversion.
9. Confirmed consultations.
10. Cost per qualified enquiry.
11. Follow-up effectiveness.

PRIMARY BUSINESS METRIC:
QUALIFIED PATIENT ENQUIRIES THAT BECOME CONFIRMED CONSULTATIONS.
Do not optimize for page views alone.
PART 17 — EXECUTION RULES
Execute the five development phases in order.
Before every phase:

* Inspect existing code.
* Create a plan.
* Preserve existing functionality.

After every phase:

* Implement.
* Test.
* Check mobile and desktop.
* Report changed files.
* Provide screenshots.
* Report errors and test results.
* Identify unresolved decisions.
* Wait for owner approval before proceeding.

Do not claim features are working unless tested.
FINAL PRODUCT VISION:
A premium, trustworthy, scientifically responsible and high-converting patient acquisition platform for German Homoeopathic Clinic, serving both Mundera and Kareli, Prayagraj, with a scalable India and international content strategy.
DESIGN PRINCIPLE:
Premium UI. Scientific medical diagrams. Genuine clinic videos. Authentic reviews. Two verified locations. One consistent phone number. Short enquiry forms. Strong CTAs.
BUSINESS PRINCIPLE:
Attract the right visitor. Build trust. Make enquiry easy. Capture the lead. Follow up. Convert appropriate enquiries into confirmed consultations.PHASE 2 — DISEASE CLUSTERS AND TEN LONG-TAIL SEO PAGES
Follow the Ultimate God Prompt.
Build the complete Health Conditions directory and condition page system.
Create the 14 core condition pages:
Hair Fall, Dandruff, Alopecia, Eczema, Psoriasis, Acne, Vitiligo, Acidity, Constipation, IBS, Piles, Kidney Stones, Allergic Rhinitis and Joint Pain.
Create the ten specified long-tail pages:

1. Hair Fall Causes, Symptoms and When to Seek Medical Help.
2. Male Pattern Hair Loss.
3. Female Hair Loss.
4. Eczema Symptoms, Triggers and Treatment Options.
5. Psoriasis Types and Symptoms.
6. Acne Causes, Types and Management.
7. Acidity and Heartburn.
8. Chronic Constipation.
9. Piles Symptoms and Medical Care.
10. Kidney Stone Symptoms and Treatment Options.

Requirements:

* Unique content.
* Search-intent mapping.
* Strong internal linking.
* Relevant scientific medical diagrams only.
* No fake human imagery.
* Premium image-led cards.
* Short consultation forms.
* Medical review workflow.
* Appropriate safety guidance.
* No unsupported treatment or cure claims.

Create drafts first. Do not publish unreviewed medical content.
Deliver the page inventory, keyword mapping, screenshots, source and review status, and test results.PHASE 3 — ABOUT, REAL VIDEOS, AUTHENTIC REVIEWS AND TWO LOCATIONS
Follow the Ultimate God Prompt.
Build:

* About Doctor page.
* About Clinic page.
* Location directory.
* Mundera location page.
* Kareli location page.
* Responsive video section.
* Authentic testimonial presentation.
* Contact and consultation pages.

Use the exact Facebook video:
https://www.facebook.com/61590094641482/videos/best-homeopathic-doctor-in-prayagraj-location-kareli-prayagraj-fahad-allahabadi/1646808956959885/
Use the exact Instagram Reel:
https://www.instagram.com/reels/DYcWEvdS_SG/
Inspect each video before assigning its title, description or testimonial label.
If the Facebook video is a genuine client testimonial, use only verified statements with appropriate permission. If it is a clinic-location video, label it as such.
Do not invent reviews, patient identities or outcomes.
For Mundera, use:
34/2, Grand Trunk Road, Ponghat Pul, Mundera, Prayagraj, Uttar Pradesh 211011, India.
For Kareli, resolve this exact Google Maps link:
https://maps.app.goo.gl/1UBaWgT8Dj4Bz1eU8
Verify and use the actual listing address. Never guess.
Build two separate Google Maps embeds, two directions links and location-specific pages.
Use the same phone everywhere:
+91 88089 00768
WhatsApp: https://wa.me/918808900768
Deliver location verification, embed testing, video testing, screenshots and review permissions still needed.PHASE 4 — INDIA AND INTERNATIONAL SEO GROWTH
Follow the Ultimate God Prompt.
Build a complete SEO strategy for:

* Prayagraj.
* Allahabad.
* Mundera.
* Kareli.
* Relevant India-wide searches.
* Eligible international audiences.

Implement:

* Technical SEO.
* Keyword-to-page mapping.
* Disease-cluster architecture.
* Long-tail content.
* Two verified location pages.
* Local business structured data where eligible.
* Sitemap.
* Robots.
* Canonicals.
* Breadcrumbs.
* Internal linking.
* Metadata.
* Search Console readiness.
* International content architecture.

Do not create thin or duplicated pages.
Do not invent search volumes or guaranteed rankings.
Do not represent international consultation as universally available.
Deliver the SEO audit, keyword map, URL inventory, structured-data validation and performance report.PHASE 5 — LEAD GENERATION AUTOMATION AND BUSINESS ANALYTICS
Follow the Ultimate God Prompt.
Transform the website into a measurable lead-generation system.
Implement:

1. Reusable short enquiry form.
2. Phone and WhatsApp tracking.
3. Callback requests.
4. Appointment enquiry capture.
5. CRM integration through secure APIs/webhooks.
6. Lead source attribution.
7. Duplicate prevention.
8. Lead assignment.
9. Follow-up tasks.
10. Consent tracking.
11. Analytics dashboard.
12. Error monitoring.

Track:

* Organic visitors.
* Disease-page traffic.
* Long-tail landing-page traffic.
* Mundera and Kareli location-page traffic.
* Facebook and Instagram referral traffic.
* Landing-page performance.
* Form starts and submissions.
* WhatsApp clicks.
* Phone clicks.
* Qualified enquiries.
* Appointment requests.
* Confirmed appointments.
* Campaign sources.
* Conversion rates.

Capture location selection and source attribution on every legitimate enquiry.
Do not send patient medical information or sensitive health details to advertising analytics platforms.
Test the complete funnel:
Google search / Google Maps / Social media
→ Relevant landing page
→ Enquiry
→ CRM
→ Lead assignment
→ Follow-up
→ Appointment request
→ Confirmed consultation.
Deliver:

* Working lead capture.
* CRM integration report.
* Analytics dashboard.
* Conversion event documentation.
* Security and privacy checks.
* End-to-end test results.

The final acceptance metric is a correctly captured, attributable and trackable genuine enquiry—not merely a button click.

keep all prompt sequentially i don't want loose any single prompt suggestions.
dont lose any things 

create a world class harness
