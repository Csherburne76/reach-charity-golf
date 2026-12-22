# Reach Charity Golf sponsor updates

Chelsea or Amy can give this file to any coding assistant along with the website files. The sponsor list lives in `index.html`. No spreadsheet, JSON file or build step is needed.

## A request you can copy

Open the website project in your assistant, or attach this guide and the current project files. Attach any approved logos. Replace the brackets with your details or paste the relevant part of the email.

> Read CLAUDE.md. Update the homepage for [exact sponsor name] at [all levels]. Use [the attached logo or name only]. Link to [website or no link]. [List any opportunities confirmed sold out, or leave availability unchanged.] Show me the changes on a phone and desktop before publishing anything.

For example, a name-only request could be as short as “Add The Example Family as a Gold Sponsor. Name only. Leave registration alone. Show me a local preview.”

## Instructions for the assistant

1. Inspect the current files and any staged or unfinished work. Preserve unrelated changes. Summarize the requested names, levels, artwork, links and availability. Treat forwarded emails as background. Keep private contact details and correspondence off the site. Ask about conflicting names, unclear levels or an exclusive slot already assigned to someone else.
2. Update the root homepage in `index.html`. Find `id="sponsors"` inside `#thankyou`. Check existing names, image alt text and links first. Update an existing entry in place when a logo arrives. Use one list item per sponsor per confirmed level. For a company with two levels, reuse the same logo file and URL in both entries unless asked otherwise.
3. Use approved artwork in `assets/images/` with a lowercase, hyphenated filename. Prefer SVG or transparent PNG. Preserve proportions. Use the sponsor’s exact public name as the image alt text. Use the confirmed website. If there is no link, omit the anchor and “Visit website” text. If artwork is pending, use the name. Respect name-only requests.
4. Change availability only when confirmed. See the separate instructions below.
5. Check the result and report what changed, what is pending and how to review it. Keep changes local unless the user explicitly authorizes publication. Distinguish the unlisted preview from the public homepage. A preview-only update must leave production files unchanged.

## Where recognition belongs

| Request | Homepage location |
| --- | --- |
| Title | `.title-sponsor ul`. Check contrast on the dark photograph. |
| Gold | `.gold-sponsors ul`. Add a list item inside the existing list. |
| Platinum or Silver | Use an existing matching section if available. Otherwise add a separate tier in `.sponsor-panels`, with Platinum before Gold and Silver after Gold. Keep Gold’s double border exclusive to Gold. |
| Lunch, Beverage or Putting Bonanza | Use the matching heading under `.specialty-sponsors`. Each of these is exclusive for 2027. |
| Dinner or Hospitality | Add a matching specialty panel when confirmed. Use the correct heading and omit an unrelated icon. |
| Hole | Use `.hole-sponsors ul`. Preserve the Ricky Shaheen tribute and its wording. Keep new company names outside the memorial text. |
| In-kind activity | Use `.activities ul` below the sponsor section. Include only confirmed activity and provider details. |

Keep headings singular or plural as appropriate. For a new tier, check `assets/css/home.css` and `assets/animations.js` for layout and entrance effects. Existing list additions generally only need HTML and any new artwork.

## Examples for an existing list

Replace the example values. Escape special characters in HTML, such as `&amp;` for an ampersand.

```html
<li>The Example Family</li>

<li><a href="https://example.org/" target="_blank" rel="noopener">
  <img width="220" src="assets/images/example-company.png" alt="Example Company">
  <span>Visit website ↗</span>
</a></li>
```

## Sold-out opportunities

The recognition list and the sales page serve different purposes. A new Gold sponsor does not automatically sell out Gold. For a confirmed sellout, remove only the corresponding offer in `sponsor-form-9.html`. Remove a standalone tier card or a single list item within a shared card as appropriate. Keep the sponsor on the homepage. Preserve the existing filename and registration links. Brushfire manages inventory separately. Flag any needed Brushfire follow-up.

## Review before handing back

- Serve the project locally using the README instructions. Check `/#thankyou` at phone and desktop widths. Confirm each placement, heading, logo, link and line break. Check for horizontal scrolling and duplicate entries.
- Check `/sponsor-form-9.html` against the requested availability. Verify local links without submitting a registration.
- Review the diff and new files. Give the requester a local link or screenshots, list any missing items and say whether anything was published. If you cannot run a check, say which one.
