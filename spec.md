# Specification

## Summary
**Goal:** Update team member portrait photos, add the firm logo with transparent background across key sections, and update the studio address in the Contact section.

**Planned changes:**
- Replace all 7 team member portrait images in Team.tsx with the newly uploaded photos (01.png → Advait Bansal, 02.png → Apaar Agrawal, 03.png → Avani Khurana, 04.png → Ishan Shukla, 05.png → Maitreyi Rathore, 06.png → Chahat Suneja, 07.png → Auditya Sheoran), using cropped/optimized square versions stored in `frontend/public/assets/generated/`
- Remove the white background from the firm logo (image-1.png) and save as `logo-transparent.png`; integrate the transparent logo into the Navbar (left side), Footer (alongside wordmark), and Hero section (above studio name)
- Update the studio address in Contact.tsx to "A/111, Sector 55, Gurugram, Haryana"

**User-visible outcome:** The team section shows the correct real photos for each member, the firm's gold geometric logo appears seamlessly across the navbar, footer, and hero with no white box, and the contact section displays the correct studio address.
