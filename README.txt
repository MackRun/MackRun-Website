MACKRUN WEBSITE PACKAGE — CLINICS + PATIENTS & ATHLETES (UPDATED)

CONTENTS
- index.html                 Clinic-focused homepage
- athletes.html              Individual patients & athletes page
- images/ankle-pod.png       Original supplied transparent pod render

POD IMAGE DISPLAY
- The clinic homepage loads the pod render from /images/ankle-pod.png.
- The patients & athletes page now has the actual pod render embedded directly
  in the HTML in both its hero and its "Meet the pod" section. This means the
  athlete page will still display the pod even if the image folder is omitted
  in a partial upload.
- Keep images/ankle-pod.png in the upload because the clinic homepage uses it.

NAVIGATION
Both pages include two audience links:
- For clinics → /
- For patients & athletes → /athletes.html

DEPLOY
Upload/replace index.html and athletes.html in your website document root.
Upload the images folder as well, preserving its name and path.
The athlete page URL will be https://mackrun.tech/athletes.html

IMPORTANT
The existing clinic homepage contact form still needs its real Formspree ID
in place of the YOUR_FORM_ID placeholder before relying on form submissions.

PRODUCT LANGUAGE
Movement Profile, Movement Consistency and Movement Drift are presented as
concepts under development, not validated clinical or performance outputs.
