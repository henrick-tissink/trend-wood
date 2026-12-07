# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Trend Wood sells custom solid-wood work to four confirmed audiences:

- **Private homeowners**, mainly families building or renovating houses around Bucharest and Ilfov, who want stairs, furniture, flooring, terraces, or cladding made for their space.
- **Architects and interior designers** who specify custom woodwork for their clients' projects.
- **Builders and contractors** who subcontract specialist joinery (stairs, cladding, terraces, balconies).
- **German-speaking clients**, served through the German locale.

The visitor's job is to judge whether this workshop can make the piece they have in mind to the quality they expect, then get in touch to discuss it.

## Product Purpose

A trilingual marketing site (Romanian default, English, German) for Trend Wood Consult, a solid-wood workshop in Ciolpani, Ilfov, Romania. It shows the services and finished projects and turns interest into contact: phone, WhatsApp, email, or the contact form. Success is a qualified enquiry about a real project.

## Positioning

- **Transylvanian craft roots.** The tradition and the craftsmen come from Transylvania; the workshop itself is in Ciolpani, Ilfov.
- **The owners do the work.** Utu and Ioana personally handle projects. This is a small workshop, not a factory.
- **Solid wood only**, with antiqued solid oak as a signature finish.
- Pieces are made to be inherited ("true furniture is not bought, it is inherited"), and every board is chosen by hand for its grain and knots.

## Operating Context

- Projects follow four steps: consultation, then design and material selection, then crafting in the workshop, then installation and finishing on site.
- Enquiries arrive by phone (Utu 0731 491 811, Ioana 0724 533 675), WhatsApp (+40 724 533 675), email (info@trendwood.ro), or the contact form (sent through Resend). Hours are Monday to Friday, 08:00 to 18:00.
- Content is managed in Sanity (projects, services, testimonials, process steps, page content, site settings), and the portfolio also has projects hardcoded in the components.

## Capabilities and Constraints

- Services: wooden stairs (interior and exterior), custom furniture, solid-wood flooring and parquet, terraces and balconies, restoration of traditional wooden houses (using original or new wood), and antiqued solid-oak wall cladding.
- Stack: Next.js 14 App Router, Tailwind, next-intl with localized pathnames (`/despre-noi`, `/uber-uns`, and so on), Sanity Studio at `/studio`, and Framer Motion. Output is standalone for self-hosting.
- Every piece of user-facing copy must exist in all three languages (ro, en, de). Romanian is the default, and the browser's locale is deliberately never auto-detected.
- The legal or trading name is **Trend Wood Consult**, and the brand name is **Trend Wood**.

## Brand Commitments

- Voice: warm, craft-proud, and plain-spoken. Wood is something the makers "feel", not just cut ("There are carpenters who cut wood and carpenters who feel it.").
- The existing logo is at `public/images/logo.png`.
- The client capitalises "Client" in Romanian copy. Keep that.

## Evidence on Hand

- **Portfolio** (real projects, with photos in `public/images/portfolio/`): Casa Utu (Utu House), solid-wood stairs, an oak table, a wooden balcony, a resinous-wood fence, a Bangkirai lake pontoon, a solid-oak table with metal legs, a terrace with a cherry-coloured resinous-wood railing, solid-wood furniture, and solid-wood cladding.
- **Testimonial** (real, confirmed by the user): a family from Bucharest, about their staircase: "…an authentic passion for wood. Our staircase is a work of art."
- **Experience and founding:** the craftsmen bring over two decades of experience (confirmed by the user); the Trend Wood workshop itself was founded in 2020 ("estd 2020" on the logo). Never present the company as 20+ years old.
- **Absent:** no press, awards, certifications, prices, or client counts. Do not invent any.

## Product Principles

1. **The work is the proof.** Real project photos and real words from clients persuade; adjectives don't.
2. **Make contact easy, and make it personal.** A visitor should always be one step from reaching a named person.
3. **Honest craft over polish.** Show grain, knots, and handwork. Never imply mass production.
4. **Three languages are equal.** Nothing ships in one locale only.
5. **Speak to both trade and home.** Homeowners need reassurance. Architects and builders need range, capability, and reliability.
