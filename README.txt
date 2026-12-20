Shadrack Omondi - Personal Portfolio (Final Milestone)

LIVE SITE: https://shadrack-445.github.io/Portfolio/
GITHUB REPOSITORY: https://github.com/Shadrack-445/Portfolio

Pages
- index.html: Home, with a time-based greeting, skills, interests, and a guide to the site
- projects.html: two projects with descriptions and status, a "How it works" pop-up for each, plus search and filter
- contacts.html: contact links table and a contact form with validation

JavaScript features
1. Project search and filter: a search box and language buttons (All, JavaScript, Python) show or hide project cards using input and click event listeners and conditionals. A status message reports how many projects are showing.
2. Light/dark mode toggle: the choice is saved with localStorage and applied on every page.
3. Contact form validation: empty and invalid email fields show inline errors, focus moves to the first invalid field, and a confirmation appears on success.
4. Time-based greeting on the Home page using the Date object.
5. Project pop-ups: a "How it works" button opens an accessible dialog with an explanation and key code; it closes with the X button, the Esc key, or a click outside.

Design choices
- Navy header and orange accents with a warm light background, defined as CSS custom properties so the dark theme only redefines the variables.
- One shared stylesheet and the same header, navigation, and footer on every page.
- Ultimately the choice to use orange and nvay blue were entirely because of visual appeal.

Accessibility
- Skip link, semantic landmarks, and aria-current on the active page link.
- Labelled form fields, errors announced with role="alert", confirmation announced with aria-live.
- aria-pressed on the theme toggle and filter buttons; alt text on images.
- Text and background colors chosen for readable contrast in both themes.
- Everything works with a keyboard.

Responsiveness
- Flexible widths, images that scale with max-width: 100%, and a media query for small screens.

Known issue
- The contact form has no backend, so it shows a confirmation but does not send the message.

Challenges I overcame
- I was vibecoding quite a bit, and my prompts would lead to the bot developing code that I didnt understand, which slowed me down
- I often forgot syntax which again slowed me down
- I would forget ideas when taking breaks and then I'd have to brainstorm all over again or just go off vague memory. I didnt really document this project
