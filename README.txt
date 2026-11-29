MACKRUN WEBSITE PACKAGE — CLINICS + PATIENTS & ATHLETES

This package contains both audience pages and the actual pod render.

FILES
- index.html                 Existing MackRun clinic-focused homepage
- athletes.html              New individual patients & athletes page
- images/ankle-pod.png       Supplied transparent MackRun pod render

HOW THE NAVIGATION WORKS
The header shows two side-by-side audience links on both pages:
- For clinics → / (index.html)
- For patients & athletes → /athletes.html
The currently open audience is highlighted.

IMPORTANT: DEPLOY THE IMAGE ASSET TOO
Do not upload just the two HTML files. Upload the complete `images` folder so this file exists on the live site at:
https://mackrun.tech/images/ankle-pod.png
Both pages reference that exact path in their product image elements.

DEPLOY
Upload/replace index.html and athletes.html in the website document root, and upload images/ankle-pod.png into the existing images folder. Preserve the folder name and path exactly.
The athlete/patient page will be at https://mackrun.tech/athletes.html

CONTACT FORM
The existing homepage source still contains a Formspree placeholder (`YOUR_FORM_ID`). Replace it with the real Formspree form ID before relying on the website contact form. The athlete page also offers a direct email link to hello@mackrun.tech.

PRODUCT LANGUAGE
Movement Profile, Movement Consistency and Movement Drift are presented as concepts in development, not validated clinical or performance outputs.
