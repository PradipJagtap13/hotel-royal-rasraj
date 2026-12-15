# SEO Development Instructions

## Purpose

These are the permanent, mandatory SEO instructions for the Royal Rasraj Hotel Website. They are derived from **Pre-Build Mandatory SEO Instructions** and must be followed throughout development.

These instructions are **non-negotiable**. Before any project changes, review the applicable sections in this document. After implementation, perform the final SEO validation checklist below and correct every violation automatically.

## Mandatory Development Workflow

- Review this file before creating, editing, or modifying any project file.
- Follow all applicable instructions for:
  - New pages
  - Existing pages
  - Components
  - Content
  - Images
  - Links
  - Navigation
  - Routing
  - Website structure
- Preserve existing functionality while implementing SEO improvements.
- If an SEO instruction conflicts with the existing architecture or another project requirement, explain the conflict and ask before making a decision.
- Do not use this file to invent SEO claims or unsupported business information.

## 1. Server-Side Rendering (SSR)

- Always use Server-Side Rendering (SSR) wherever possible.
- Do not build the website using Client-Side Rendering (CSR) as the primary rendering method.
- Ensure all important pages are fully rendered on the server for search engine crawlers.

Before implementation, verify that important page content is present in server-generated HTML, not only after browser JavaScript execution.

## 2. SEO-Friendly URL Structure

Every URL generated or controlled by the project must follow these rules:

- Use clean, human-readable, structured URLs.
- Never use random IDs or meaningless characters.
- Avoid unnecessary URL parameters.
- Keep URLs short and descriptive.
- Use lowercase letters only.
- Separate words with hyphens (`-`).
- Never use underscores (`_`).
- Include relevant target keywords for the business, service, or product naturally.
- Maintain a logical folder and page hierarchy.
- Remove unnecessary stop words whenever possible:
  - `the`
  - `a`
  - `an`
  - `of`
  - `for`
  - `in`
- Use HTTPS URLs only.
- Keep trailing-slash usage consistent across the website.
- Never use hash (`#`) fragments for page URLs.
- Hash fragments must not be treated as separate SEO pages.
- Single-page websites may use accessible section links when needed, but must not create fake page URLs or rely on hash fragments as separate SEO page URLs.

### URL Examples

```text
Preferred:
/rooms
/banquet-hall
/dining

Avoid:
/rooms.html
/Rooms_And_Stay
/page?id=12345
/the-royal-rasraj-hotel-in-dhule
```

The examples illustrate the original requirements. Existing URLs must not be changed without considering canonical URLs, redirects, internal links, sitemap entries and the applicable architecture.

## 3. Unique Meta Title and Meta Description

Every webpage must contain:

- A unique Meta Title.
- A unique Meta Description.

Requirements:

- Never reuse identical metadata across multiple pages.
- Metadata must exist inside the actual HTML document generated for that page.
- Do not rely on a single global/root metadata file that serves every page.
- Use relevant, page-specific keywords naturally.
- Do not invent claims or unsupported business details.

Example structure:

```html
<title>Rooms in Deopur Dhule | Royal Rasraj</title>
<meta
  name="description"
  content="Explore room options at Royal Rasraj in Deopur, Dhule, and contact the property directly."
/>
```

The example is structural and must be customized with accurate, verified page content.

## 4. Canonical Tags

Every page must contain a Canonical URL.

### Rules

- Standard pages must use a self-referencing canonical tag.
- URLs containing query parameters must not use a self-referencing canonical.
- Query-parameter pages must reference the clean canonical URL.
- Use canonical tags to prevent duplicate-content issues.

Example for a standard page:

```html
<link rel="canonical" href="https://example.com/rooms/" />
```

Example for a page reached with query parameters:

```html
<link rel="canonical" href="https://example.com/rooms/" />
```

Replace the example domain with the real production domain.

## 5. Website Favicon

- The favicon must always use the official brand or business logo.
- Never leave the default framework favicon, including Vite, React or Next.js placeholders.
- Replace every placeholder favicon before project completion.
- Keep the favicon and official brand-logo assets consistent and organized.

## 6. XML Sitemap

Generate a complete and accurate XML Sitemap.

### Sitemap Requirements

- Include every unique indexable page.
- Include both static and dynamic pages.
- Exclude duplicate URLs.
- Exclude query-parameter URLs.
- Exclude redirected URLs.
- Include only clean canonical URLs.
- Generate or update the sitemap only after all pages have been created.

Example sitemap entries:

```xml
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
  </url>
  <url>
    <loc>https://example.com/rooms/</loc>
  </url>
</urlset>
```

Replace the example domain and URLs with valid production URLs.

## 7. Proper 404 Response

The custom 404 page must:

- Return the correct HTTP `404` status code.
- Never return HTTP `200`.
- Never return HTTP `202`.
- Be crawl-safe and SEO compliant.

Example server behavior:

```text
Requested URL missing: HTTP 404
Custom 404 page: Rendered as the 404 response body
```

Do not serve ordinary page content or a successful status code for a missing URL.

## 8. URL Stability

- Do not create unnecessary redirects.
- Avoid redirect chains.
- Avoid redirect loops.
- Modify existing pages instead of creating replacement pages that require redirects whenever possible.
- Keep URLs stable throughout development.
- Ensure existing internal links point directly to clean, canonical URLs rather than redirected or duplicate URLs.

## 9. Remove Unused Code

Before completing a project or release:

- Remove unused components.
- Remove unused files.
- Remove unused CSS.
- Remove unused JavaScript.
- Remove unused libraries.
- Remove unused packages.
- Remove dead code.
- Remove duplicate components.

The final codebase must be clean, optimized and production-ready.

## 10. Heading Structure

Every page must follow a proper HTML heading hierarchy:

- Use exactly one H1 per page.
- Never use multiple H1 tags on a single page.
- Use H2-H6 in logical hierarchical order.
- Do not skip heading levels unnecessarily.
- Make the H1 clearly represent the primary topic.
- Include the main target keyword naturally in the H1.

### Example

```html
<h1>Rooms and Stay at Royal Rasraj</h1>
<h2>Standard Room</h2>
<h2>Deluxe Room</h2>
<h2>Executive Room</h2>
```

Do not create duplicate or competing primary topics with multiple H1 elements.

## 11. Image SEO, File Naming and Centralized Storage

### SEO-Friendly Image Filenames

- Give every image a clear, descriptive, SEO-friendly filename.
- Accurately describe the image content and context.
- Use lowercase letters.
- Separate words with hyphens (`-`).
- Do not use spaces.
- Do not use underscores.
- Do not use random strings.
- Do not use generic filenames such as:
  - `IMG_001.jpg`
  - `image1.png`
  - `screenshot-final.png`
- Use relevant business, location, product or service keywords naturally where appropriate.
- Do not keyword-stuff filenames.
- Keep filenames concise, meaningful and stable.
- Do not rename unrelated existing images unless required.

### Centralized Image Storage

- Store website images in one clearly organized, centralized image directory.
- Choose the directory appropriate to the framework:
  - `/public/images/` for public assets served directly
  - `/src/assets/images/` for imported framework assets
- Use the chosen location consistently.
- Do not scatter website images across unrelated folders.
- Descriptive subfolders are allowed only when clearly useful, such as:
  - `/images/rooms/`
  - `/images/restaurant/`
  - `/images/banquet/`
- All subfolders must remain inside the centralized image directory.
- Before moving images, check how the framework references public and imported assets.
- Update every affected image reference.
- Verify that moving or renaming an image does not break any page.
- Keep official brand-logo and favicon assets organized consistently with the project conventions.

### Image Optimization and Accessibility

- Use appropriate modern formats such as WebP or AVIF when supported.
- Retain suitable fallbacks where needed.
- Compress and resize images for their actual display dimensions.
- Avoid unnecessarily large files and oversized images.
- Use meaningful, accurate alt text for informative images.
- Describe the image naturally.
- Include relevant keywords in alt text only when appropriate.
- Use empty alt text for purely decorative images:

```html
<img src="/images/decorative-divider.png" alt="" />
```

- Set image width and height or an appropriate aspect ratio.
- Use responsive images where appropriate.
- Lazy-load below-the-fold images when suitable.
- Do not lazy-load the main above-the-fold/LCP hero image if lazy loading would delay it.
- Use descriptive image URLs that follow the project's URL conventions.
- Avoid random or meaningless filenames in image paths.
- Do not change an image's content, brand identity or meaning merely to insert keywords.
- Do not use misleading alt text.
- Verify that every image path resolves correctly.
- Verify image loading on mobile and desktop.
- Remove broken image placeholders and missing image assets.

### Image Example

```html
<img
  src="/images/rooms/deluxe-room-royal-rasraj.jpg"
  alt="Deluxe room at Royal Rasraj Hotel in Deopur, Dhule"
  width="1200"
  height="900"
  loading="lazy"
/>
```

Use only accurate information and verified property photographs.

## 12. All Website URLs and Links

Apply the SEO-friendly URL rules in Section 2 to every URL the project controls:

- Page routes
- Internal links
- Image asset paths
- Any other generated website URLs where applicable

### Internal Link Requirements

- Use descriptive, readable, lowercase URL paths.
- Separate words with hyphens.
- Avoid underscores, random IDs, meaningless slugs and unnecessary query parameters.
- Internal links must point directly to the intended clean, canonical URL.
- Do not link to redirected or duplicate URLs.
- Keep trailing-slash conventions consistent.
- Use HTTPS for production URLs.

### External Link Requirements

- Do not alter third-party URLs that the business supplied unless explicitly requested.
- Third-party links include supplied social-media, map and similar URLs.
- Keep external links accurate and functional.

For supplied external URLs:

```html
<a
  href="https://maps.example.com/"
  target="_blank"
  rel="noopener noreferrer"
>
  View on Google Maps
</a>
```

This example illustrates link behavior only and must be replaced with the accurate supplied destination.

## 13. Final Mandatory SEO Validation

Before marking the project complete, perform a complete SEO audit and verify every item below:

### Rendering and URLs

- [ ] Server-Side Rendering is implemented wherever possible.
- [ ] Important pages are fully rendered for search engine crawlers.
- [ ] Every URL follows SEO-friendly URL practices.
- [ ] Every project-controlled page and asset URL uses a clean, readable, lowercase, hyphen-separated path where applicable.
- [ ] No hash-based page URL is used for a separate SEO page.
- [ ] HTTPS is used for production URLs.
- [ ] Trailing-slash usage is consistent.
- [ ] Internal links point directly to clean canonical URLs.
- [ ] Third-party URLs supplied by the business remain accurate and functional.

### Metadata and Canonicals

- [ ] Every page has a unique Meta Title.
- [ ] Every page has a unique Meta Description.
- [ ] Metadata exists in the actual HTML document for each page.
- [ ] Metadata is page-specific and based on accurate page content.
- [ ] Every page contains a Canonical URL.
- [ ] Standard pages use self-referencing canonicals.
- [ ] Query-parameter URLs reference clean canonical URLs and do not self-reference.
- [ ] Duplicate canonical URLs do not remain.

### Favicon and Sitemap

- [ ] The official brand or business logo is used as the favicon.
- [ ] The framework's default favicon has been replaced.
- [ ] The XML Sitemap includes every unique indexable page.
- [ ] Static and dynamic indexable pages are included.
- [ ] Duplicate URLs are excluded.
- [ ] Query-parameter URLs are excluded.
- [ ] Redirected URLs are excluded.
- [ ] Only clean canonical URLs appear in the sitemap.
- [ ] The sitemap was generated or updated after all pages were created.

### Status and Redirects

- [ ] The custom 404 page returns HTTP 404.
- [ ] The 404 page does not return HTTP 200 or HTTP 202.
- [ ] No redirect chains exist.
- [ ] No redirect loops exist.
- [ ] No unnecessary redirects exist.

### Code Cleanup

- [ ] Unused components are removed.
- [ ] Unused files are removed.
- [ ] Unused CSS is removed.
- [ ] Unused JavaScript is removed.
- [ ] Unused libraries are removed.
- [ ] Unused packages are removed.
- [ ] Dead code is removed.
- [ ] Duplicate components are removed.

### Headings

- [ ] Every page contains exactly one H1.
- [ ] The H1 represents the primary page topic.
- [ ] The H1 includes the main target keyword naturally.
- [ ] H2-H6 headings are used in a logical hierarchy.
- [ ] Heading levels are not unnecessarily skipped.

### Images

- [ ] Every image has a descriptive, SEO-friendly filename where appropriate.
- [ ] Filenames use lowercase letters and hyphens.
- [ ] Image filenames contain no spaces, underscores or random strings.
- [ ] Generic placeholder filenames remain only until replaced, if placeholders are temporarily required.
- [ ] All website images use the project's chosen centralized image directory.
- [ ] Descriptive subfolders are used only where clear.
- [ ] Official brand and favicon assets are organized consistently.
- [ ] Images are appropriately compressed and resized.
- [ ] Modern formats such as WebP or AVIF are used when supported with suitable fallbacks.
- [ ] Informative images have meaningful, accurate alt text.
- [ ] Decorative images use empty alt text.
- [ ] Image width and height or an appropriate aspect ratio is set.
- [ ] Responsive images are used where appropriate.
- [ ] Below-the-fold images are lazy-loaded where suitable.
- [ ] The above-the-fold/LCP hero image is not lazy-loaded if that would delay loading.
- [ ] Every image path resolves correctly.
- [ ] No broken image placeholders or missing image assets remain.
- [ ] Images load correctly on mobile and desktop.

### Links

- [ ] All internal page links follow the SEO-friendly URL rules.
- [ ] All generated project-controlled URLs follow the SEO-friendly URL rules.
- [ ] No internal link points to a redirected or duplicate URL.
- [ ] Supplied third-party URLs are accurate and unchanged unless explicitly requested.

## Violation Handling

If any requirement is violated:

1. Correct the violation before considering the implementation complete.
2. Re-run the full validation after the correction.
3. If a violation cannot be corrected because it conflicts with the current architecture or another requirement, explain the conflict and ask for a decision before proceeding.
