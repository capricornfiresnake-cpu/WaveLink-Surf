# Wavelink Surf site: project notes

Static HTML/CSS/JS site. Pushing `main` to GitHub auto-deploys to wavelinksurf.com through Vercel. Never push without the owner's go-ahead.

## Coastal Surf Tours: temporarily removed (since 2026-12-06)

Coastal Surf Tours is off the public site for now. We intend to bring it back after reaching out to partners.

What is preserved, and where:

- `_archive/coastal-surf-tours/tours.html`: the full page, including its copy, the `assets/img/yew.jpg` photo reference, pricing ($225 for the first guest, $100 for each additional guest, up to 5 guests), and the per-student booking form with its email-request script. Contact details in it are already current.
- `assets/img/yew.jpg`: the tour photo, left in place.
- `assets/css/style.css`: the "SURF TOURS" block is still there and still styles the page.
- `.vercelignore` keeps `_archive/` off the live site. `vercel.json` sends `/tours.html` and `/tours` to the homepage with a temporary (307) redirect.
- The last commit with the page live is `30f6616`.

To restore it:

1. `git mv _archive/coastal-surf-tours/tours.html tours.html`
2. Copy the current header, mobile menu and footer from another page into `tours.html`, because the archived copy's chrome is frozen at 2026-12-06.
3. Add the Surf Tours link back after "Book Online" in every page:
   - desktop nav: `<li><a class="nav__link" href="tours.html">Surf Tours</a></li>`
   - mobile menu and footer "Explore": `<li><a href="tours.html">Surf Tours</a></li>`
   - in `tours.html` itself, give the desktop link `aria-current="page"`.
4. In `sitemap.xml`, add `<url><loc>https://wavelinksurf.com/tours.html</loc><priority>0.9</priority></url>` after the book.html entry.
5. Delete the two `/tours` entries under `redirects` in `vercel.json`.
6. Optional: in `faq.html` under "How long is each lesson?", re-add "Our Coastal Surf Tours run about 3.5 hours, door to door." with a link to `tours.html`.
7. Check the booking form shows one section per guest and the totals ($225 / $325 / $425 / $525 / $625), then push.

## Private lessons: Whop payment, Ari schedules (since 2026-12-17)

On `book.html` and `index.html`, the Private Lesson "Book Now" opens a choice popup (`#private-modal`) instead of Acuity. The popup markup is in both pages (keep them in step); its script is `assets/js/private-booking.js`. Each option links to its Whop product page:

- Single Private Lesson, $150: https://whop.com/wavelinksurf-com/private-lesson-e5/
- 5-Pack Private Lessons, $700 ($140 per lesson): https://whop.com/wavelinksurf-com/5-pack-surf-lesson/

Whop only takes payment. After payment, Ari contacts the customer to schedule, and coordinates all five dates for the 5-pack; the popup tells customers this. We plan to add Calendly scheduling later. Semi-Private still books through Acuity on both pages.

## Contact details

Phone 858-281-9936 (`tel:+18582819936`). Email ariengel7@gmail.com. Booking requests from the site go to that address through `mailto:` links in `assets/js/group-booking.js`, `assets/js/checkout.js` and the archived tour page.
