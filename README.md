# WELSHIRE WEBSITE

Premium static website built with HTML5, CSS3 and vanilla ES6 JavaScript.

## Structure

- index.html
- about.html
- services.html
- projects.html
- project.html
- process.html
- contact.html
- privacy.html
- terms.html
- services/*.html
- assets/css/style.css
- assets/js/main.js
- assets/js/projects.js
- robots.txt
- sitemap.xml

## Portfolio updates

Edit ONLY:

`assets/js/projects.js`

Add a project object to `PROJECTS`. The portfolio overview, filters and project detail page will automatically use the new project.

Project fields:
- id
- title
- client
- category
- location
- year
- status
- description
- fullDescription
- services
- featuredImage
- gallery

The detail page is generated at:

`project.html?id=YOUR_PROJECT_ID`

## Contact form

The form has:
- browser/frontend validation
- loading state
- success/error state
- configurable POST endpoint
- no hardcoded credentials

Open `contact.html` and replace:

`data-endpoint="YOUR_FORM_ENDPOINT"`

with your server-side form endpoint.

### SMTP

Pure HTML/CSS/JavaScript cannot safely send SMTP mail directly because SMTP credentials must never be exposed in browser code.

For Hostinger, use a small server-side endpoint (typically PHP) or a trusted form-processing service. Configure the endpoint to use:
- SMTP host
- SMTP port
- SMTP encryption
- SMTP username
- SMTP password
- destination Welshire email

Keep all SMTP credentials server-side.

## Replace demo contact details

The starter site currently uses:
- Phone: +256 700 000 000
- Email: hello@welshire.com
- WhatsApp: +256 700 000 000

Replace these in `assets/js/main.js` and `contact.html` before launch.

## Images

Demo project photography uses remote Unsplash image URLs. Replace these with Welshire-owned project photography before launch for brand authenticity, image rights and maximum performance.

## Publishing on Hostinger

1. Extract the ZIP.
2. Open Hostinger File Manager.
3. Open the site's `public_html` directory.
4. Upload the contents of this folder.
5. Ensure `index.html` is in `public_html`.
6. Replace demo contact details.
7. Configure the contact form endpoint.
8. Replace demo imagery with optimized WebP/AVIF project images.
9. Test every navigation link, phone link, WhatsApp link and form submission.
10. Submit `https://welshire.com/sitemap.xml` to Google Search Console.

## Important pre-launch edits

- Confirm final company legal name.
- Confirm phone/WhatsApp number.
- Confirm official email.
- Confirm domain.
- Replace demo images.
- Add real project information.
- Add final privacy/terms language reviewed for the operating jurisdiction.
- Configure server-side form handling / SMTP.
