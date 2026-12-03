# FARESI GROUP — Website

Static site (HTML + CSS + vanilla JS). GSAP, ScrollTrigger, Lenis and Three.js are loaded from CDNs.

## Run it
Open the folder in VS Code and use the **Live Server** extension (right-click `index.html` → *Open with Live Server*), or just open `index.html` in a browser.

## Structure
```
index.html              page markup (sections: home, about, services, process, work, why, contact)
css/styles.css          all styles; colour themes via [data-theme="blue|white|dark"] + CSS variables
js/content.js           EDIT HERE: CONFIG (WhatsApp, email, social links), SERVICES, REELS, POSTS, STEPS, WHY
js/render.js            DOM helpers + renders the data-driven sections from content.js
js/contact.js           contact buttons + inquiry form (FormSubmit, sends directly)
js/services.js          services accordion
js/menu.js              mobile menu + smooth anchor navigation
js/scene.js             Three.js scene (services section)
js/motion.js            text splitting, Lenis, GSAP / ScrollTrigger animations
js/intro.js             hero entrance + intro sequence
js/main.js              entry point (runs motion -> scene -> intro)
assets/images/          logos, hero still, project images, favicons
assets/video/           hero video
```
Scripts are plain (non-module) files sharing one global scope, so keep the `<script>` order in `index.html`.

## Common edits
- **Contact details / socials**: `CONFIG` in `js/content.js`.
- **Reels**: `REELS` in `js/content.js`. An empty `src` shows a COMING SOON placeholder; set `src` (and optionally `poster`) to show a real video.
- **Design posts**: `POSTS` in `js/content.js`. An empty `src` shows a COMING SOON placeholder; set `src` and `alt` to show a real image.
- **3D icons** (Services section): one per service, in `js/scene.js`. The order matches `SERVICES`.
- **Inquiry form**: sends to `CONFIG.email` through FormSubmit, with no email app opening. After deploying, submit one test message and click the activation link FormSubmit emails you (check Spam); until then messages are not delivered and visitors see an error. If sending fails, the form shows a message suggesting WhatsApp.
- **Hero video**: replace `assets/video/hero-video.mp4`. It loops continuously and never pauses. `assets/images/hero-still.webp` is only the fallback shown behind it.

`index.html` references `site.webmanifest`, which is not included; add one or remove that line.
