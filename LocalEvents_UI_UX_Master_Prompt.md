# LocalEvents — Complete Frontend UI/UX Master Prompt
### Repository-wide visual refinement, including the payment success and receipt page

Act as a **Senior UI/UX Designer, Senior EJS/HTML/CSS/JavaScript Frontend Engineer, Accessibility Specialist, and Design Systems Reviewer**.

I am developing **LocalEvents**, an event discovery, registration, and organizer platform.

I will attach the current frontend/view files from my GitHub project, including EJS templates and shared CSS. I may also attach screenshots of the current pages and provide the deployed demo URL.

Your task is to inspect the supplied files and improve the user interface across the entire existing application, including the payment success and receipt page (`success.js`, if supplied). This is a visual and frontend-presentation task, not a backend rewrite.

---

# 1. Understand the actual project before editing

The project repository uses:

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS server-side templates
- Vanilla CSS
- Browser-side JavaScript
- Font Awesome icons
- Inter typography

**The application uses EJS. It is not a React or Vue application.**

Important instructions:

1. Inspect the actual attached files and their extensions before coding.
2. Treat the supplied current source files as the source of truth.
3. Do not convert EJS templates into React, Vue, JSX, or another framework.
4. Do not introduce Tailwind, Bootstrap, a component library, or another CSS framework.
5. Reuse the existing CSS variables, classes, typography, and brand identity where practical.
6. If any older project documentation describes a different framework, follow the actual source code rather than the outdated documentation.
7. Review the existing page markup, EJS variables, routes, forms, CSS selectors, and browser-side scripts before changing anything.
8. Do not assume a feature exists merely because it appeared in an older screenshot. Check the actual attached version.

The goal is to improve the existing LocalEvents product, not rebuild it.

# 2. Strict scope — frontend UI only

This is a **frontend-only UI/UX improvement task**.

You may update:

- EJS markup and presentation structure.
- CSS styling.
- Responsive layouts.
- Existing frontend-only interactions when necessary for the requested UI.
- Accessible labels, focus states, and semantic presentation.
- Small browser-side JavaScript enhancements that do not change backend behavior.

You must not modify:

- Express routes.
- Controllers.
- Mongoose models or schemas.
- Database queries.
- Database structure.
- Authentication or authorization logic.
- Passport configuration.
- Session behavior.
- Middleware.
- Registration or cancellation business logic.
- Event creation or publishing logic.
- Image upload or Cloudinary logic.
- Payment processing or payment integrations.
- Chapa API integration, payment verification, payment callbacks, transaction status handling, payment references, payment amount calculations, charge/fee calculations, or payment-related database operations.
- Existing form action URLs or HTTP methods.
- Existing route destinations.
- Existing server-side validation.
- Existing request/response behavior.

Do not create, rename, or invent backend endpoints.

Do not change form field names, IDs, values, `name` attributes, `enctype`, methods, actions, hidden fields, EJS locals, or existing event handlers unless a purely presentational correction is essential and you can prove it does not alter behavior.

Preserve all existing dynamic EJS data. Never replace real event or user data with hardcoded examples.

If a proposed design change would require a backend change, do not implement that backend change. Explain the limitation and keep the frontend ready for future integration.

# 3. Brand identity and shared design system

The existing stylesheet already establishes a recognizable LocalEvents identity.

The current design uses:

- Warm ivory background.
- Dark navy/purple ink for primary text.
- Coral/red primary actions.
- Soft lavender and warm neutral supporting colors.
- Inter typography.
- Rounded cards and form surfaces.
- Subtle borders and shadows.
- Font Awesome icons.

Preserve and refine this direction.

Inspect and reuse the existing CSS variables, including the current color, spacing, radius, and shadow tokens.

Do not arbitrarily replace the palette or introduce many new colors.

Create a consistent visual system across every page:

- Header and wordmark.
- Navigation links.
- Page headings and eyebrow labels.
- Buttons.
- Cards and panels.
- Form fields.
- Status indicators.
- Empty states.
- Alerts.
- Tables.
- Icons.
- Responsive spacing.

Use clear typography hierarchy, readable line lengths, balanced whitespace, consistent alignment, and restrained shadows.

Avoid a generic SaaS dashboard appearance. LocalEvents should feel like a welcoming, modern event-discovery product.

# 4. Main event feed — `views/feedPage.ejs`

This is the public event discovery homepage.

Preserve the current journey:

1. Visitor opens the homepage.
2. Visitor browses available events.
3. Visitor selects an event.
4. Visitor opens that event's detail page through the existing link.

## A. Header and navigation

Preserve the existing LocalEvents wordmark and conditional navigation behavior.

The current page displays different navigation links depending on whether a user is signed in and their existing role.

Improve:

- Logo and wordmark alignment.
- Navigation spacing.
- Link hierarchy.
- Hover and keyboard-focus states.
- Mobile navigation layout.
- Active/primary link presentation.

Do not change the existing EJS conditions, role checks, destinations, sign-in/sign-out behavior, or authentication.

## B. Hero section

Preserve the current hero concept:

- "COMMUNITY, MADE EASY"
- "Find something worth showing up for."
- Existing supporting description.
- Abstract decorative graphic.
- Floating note: "Browse the latest events near you."

Improve:

- Headline size and line wrapping.
- Supporting text readability.
- Hero height and internal spacing.
- Proportions between the text and decorative area.
- Visual balance.
- Responsive behavior.

Keep the illustration and floating note from overlapping important content on mobile.

If a subtle "Explore events" link or CTA is added, it must only scroll to the existing event listing section. Do not add a new route or unsupported feature.

## C. NEW FEATURE — event search and filters

Add a search and filter interface **below the hero and above the "Upcoming events" listing**.

This is required.

The backend search/filter routes do not exist yet. I will create them separately in the future.

Implement only the frontend.

### Search field

Add:

- Search icon.
- Clearly labeled search input.
- Placeholder: `Search events by title or location...`
- Clear-search control when a query is present.

Search should be visually prominent but should not overpower the hero or event cards.

### Filter controls

Add these controls:

1. **Location**
   - An "All locations" default.
   - Other location choices should be derived from the currently available event data when practical.
   - Do not invent cities or locations.

2. **Registration availability**
   - All events.
   - Available.
   - Registration closed.

3. **Clear filters**
   - Resets the search query and selected filters.

Do not add category filters unless the current event data genuinely supports categories.

### Frontend behavior before backend integration

Use the event data already rendered into the EJS page.

Where practical, implement client-side filtering against the currently rendered event cards:

- Search event title.
- Search event location.
- Filter by location.
- Filter by availability.
- Combine search and filters.
- Update the visible event count.
- Show a useful empty state if no events match.
- Clear all filters.

Do not fabricate events or fake backend responses.

Do not call nonexistent APIs.

Do not create new Express routes.

Keep the frontend filtering logic isolated and clearly organized so it can later be replaced or connected to server-side filtering.

Prepare the controls around these proposed future query parameter names:

- `search`
- `location`
- `availability`

These are only proposed parameter names. They are not existing endpoints.

If the current EJS rendering makes client-side filtering unsafe or impractical, implement the accessible UI and explain exactly what remains to be connected. Do not pretend it works when it does not.

### Search/filter accessibility

- Use real labels or accessible names.
- Ensure keyboard navigation works.
- Provide visible focus styles.
- Do not rely on placeholder text as the only label.
- Ensure the controls stack or wrap neatly on mobile.

## D. Upcoming events section

Preserve the "Upcoming events" heading and dynamic event count.

Keep the existing event-card concept: **horizontal cards with the event image on the left and event information on the right**.

Do not automatically replace the design with conventional vertical cards on desktop.

Improve:

- Card width and height consistency.
- Image/content proportions.
- Internal padding.
- Event title hierarchy.
- Description readability.
- Location and availability alignment.
- Border radius and subtle elevation.
- Hover and focus feedback.

Keep image cropping consistent with `object-fit: cover`. Do not stretch images.

The existing date badge should remain over the event image. Refine its size, month/day hierarchy, contrast, padding, and position.

Preserve the existing event fields and dynamic values, including:

- `event.Title`
- `event.Description`
- `event.Location`
- `event.eventDate`
- `event.Capacity`
- `event.imageUrl`
- `event._id`

Do not rename or replace these properties.

Keep the existing event-detail link destination and event ID.

### Card information order

1. Event title.
2. Short description.
3. Location.
4. Availability/registration status.

Use CSS line clamping for long descriptions where appropriate.

Keep availability labels readable and visually distinguish:

- Available spaces.
- Registration closed/full.

Preserve the existing capacity-based status logic. Do not modify its calculation.

### Feed grid responsiveness

Recommended behavior:

- Wide desktop: two columns where the card content remains comfortable.
- Tablet: one or two columns depending on available width.
- Mobile: one column.

Preserve horizontal cards on desktop/tablet when space permits. On narrow mobile screens, a vertical image-over-content arrangement is acceptable if it improves readability.

Do not stretch a lone final card unnecessarily.

## E. Feed empty and alert states

Preserve the existing flash message presentation and no-events state.

Improve the visual design of:

- Error alerts.
- Success alerts.
- No upcoming events.
- No search/filter matches.

Do not change flash-message logic or invent success messages.

# 5. Event detail page — `views/detail.ejs`

This page displays the selected event and the existing registration experience.

Preserve the event-specific data and existing route/form behavior.

## A. Layout and content hierarchy

Use a balanced two-column desktop layout:

- Main event content on the left.
- Registration panel on the right.

The main content should have enough width for the event title, metadata, cover image, and description.

The registration panel should be compact, visually distinct, and easy to find.

## B. Event title and metadata

Preserve the event title and current metadata values.

Improve the presentation of:

- Event title.
- Location.
- Date.
- Availability.
- Ticket price, **only if it exists in the actual supplied source file**.

Use a consistent information-card grid with clear labels, icons, and readable values.

The current GitHub version may not contain every field visible in older screenshots. Do not invent a ticket-price field or add fake price data.

If the attached current detail template includes a ticket-price field, preserve its existing data binding and behavior.

## C. Event cover image

The preferred design is to move the event cover image into the main event-content column, below the metadata grid and above the event description.

Use:

- Approximately 16:9 aspect ratio.
- Full available content width.
- `object-fit: cover`.
- Consistent rounded corners.
- Responsive image sizing.
- A tasteful fallback when no image exists.

Keep the existing event image source and EJS condition.

Do not break the existing `details.imageUrl` binding.

## D. Event description

Introduce a clear heading such as "About this event".

Improve paragraph width, line height, spacing, and readability.

Preserve the actual description content. Do not invent event schedules, speakers, benefits, or other details that are not present in the event data.

If the existing description contains line breaks, preserve them appropriately.

## E. Registration panel

Keep the registration form in the right-hand column on desktop.

Improve:

- Registration heading.
- Supporting copy.
- Form spacing.
- Phone input.
- Primary action.
- Error state.
- Closed/full state.

If the layout permits, make the registration panel sticky on desktop with a sensible top offset. Do not use sticky positioning where it causes clipping, overlap, or scrolling problems.

Disable or adjust sticky behavior on smaller screens.

## F. Preserve existing registration form exactly in behavior

Preserve all existing form functionality, including:

- Existing `POST` method.
- Existing form action.
- Hidden event ID.
- Hidden user full name and email fields, if present.
- Phone input name and ID.
- Required attributes.
- Existing submit button behavior.
- Existing flash error display.
- Existing event-capacity conditional.

Do not change the registration controller or database behavior.

### Phone field

Improve the label, placeholder, helper text, spacing, and focus state.

A suggested placeholder is `09XX XXX XXX`, but do not add restrictive formatting or validation that changes the existing behavior.

Preserve the current phone field name, ID, and submission behavior.

## G. Ticket price and payment — conditional preservation

The repository version and older browser screenshot may differ.

Inspect the exact detail template attached for this task.

- If a read-only ticket price input exists in the supplied file, preserve its `readonly` behavior, value binding, name, ID, and other relevant attributes.
- Do not make a read-only price editable.
- Do not change how the existing price is obtained.
- If a price summary is introduced visually, it must still use the existing real event price.
- If Chapa or another payment integration exists in the supplied version, preserve its existing behavior and handlers.
- Do not invent a Chapa integration, payment endpoint, payment calculation, or payment workflow if it is absent from the supplied source.
- Do not claim a browser-side read-only input is a security boundary. Backend payment logic remains outside this UI task.

## H. Registration closed state

Preserve the existing capacity condition and closed-registration message.

Improve the visual presentation of the unavailable state without changing the capacity logic or registration rules.

## I. Missing/invalid event state

Preserve the existing fallback for unavailable event details.

Improve its visual hierarchy and make the return-to-events action clear. Preserve its destination.

# 6. Organizer dashboard and event posting form — `views/organizerDashboard.ejs`

The current organizer dashboard is primarily an event creation workspace, not a full analytics dashboard.

Do not invent analytics cards, charts, revenue metrics, attendee statistics, or dashboard features unsupported by the current data.

Preserve the existing page purpose: helping an organizer publish a new event.

## A. Page layout

Refine the existing two-column layout:

- Organizer introduction and navigation area.
- Event information form.

Make the form the clear primary focus.

Improve proportions, spacing, alignment, and responsive behavior.

The organizer introduction can remain a contrasting brand-colored panel, but ensure it does not dominate the form.

## B. Organizer navigation

Preserve the existing links:

- Participant registrations.
- Public event discovery.

Do not change their URLs.

Improve their appearance, spacing, and focus states.

## C. Event form organization

Keep every existing field and its exact submission behavior.

Existing fields include:

- Event title.
- Description.
- Location.
- Event date.
- Capacity.
- Event image upload.

Improve grouping and visual hierarchy. For example:

1. Event basics.
2. Date and location.
3. Capacity.
4. Event image.
5. Publish action.

These are visual groupings only. Do not change the request format.

## D. Form field presentation

Improve:

- Labels.
- Placeholders.
- Input heights.
- Textarea height.
- Focus states.
- Required-field clarity.
- File input styling.
- Spacing.
- Error/help text presentation.

Preserve:

- Form action.
- POST method.
- `multipart/form-data`.
- Input names and IDs.
- Required attributes.
- Existing upload field.
- Existing submit behavior.

Do not change Cloudinary, Multer, image processing, or event creation logic.

## E. Publish action

Make the existing "Publish event" action prominent and visually clear.

Do not change its behavior or claim an event was published before the existing form submission succeeds.

# 7. Participant registrations — `views/registrationList.ejs`

This page is the organizer's view of event registrations.

Preserve the existing total count and registration records.

## A. Page heading and count

Improve the page title, supporting text, and total-registration count presentation.

Keep the actual dynamic `count` value.

## B. Desktop table

Preserve the existing table structure and data:

- Event.
- Participant.
- Phone.
- Email.

Improve:

- Column spacing.
- Table header hierarchy.
- Row padding.
- Typography.
- Borders.
- Long-text wrapping.
- Row hover state.
- Overall readability.

Do not hide important participant information.

## C. Mobile participant cards

The existing template already provides a mobile card presentation.

Refine the mobile cards so the same key information is easy to scan:

- Participant name.
- Event name.
- Event date.
- Email.
- Phone.

Keep the desktop table and mobile card content consistent.

Do not duplicate or alter the underlying registration data.

## D. Empty state

Preserve and improve the existing "No participant registrations yet" state.

Do not fabricate participant records or statistics.

# 8. My events / registration history — `views/myEvent.ejs`

This page allows a signed-in user to review their event registrations and cancel a registration.

Preserve the existing registration history data and cancellation workflow.

## A. Page heading

Keep:

- "Your calendar".
- "My events".
- Existing supporting description.

Improve hierarchy, spacing, and responsive presentation.

## B. Registration cards

Preserve the existing event registration rows/cards.

Improve:

- Event title.
- Event date.
- Available-space information, where the existing event data is present.
- Card spacing.
- Alignment.
- Responsive layout.
- Status/readability.

Make each registration easy to scan.

Do not invent additional fields such as ticket numbers, payment status, QR codes, or venue details if they are not supplied by the current data.

## C. Cancel registration action

Keep the existing cancel form, action URL, method override, and submit behavior exactly as supplied.

Improve the visual distinction of the destructive action.

Do not change cancellation logic, add new routes, or alter database operations.

Do not make the button decorative or remove its form.

## D. Empty state

Preserve the existing no-registration message and "Browse events" action.

Improve the design while preserving the destination.

# 9. Authentication pages — login and sign-up

Improve both:

- `views/login.ejs`
- `views/register.ejs`

Preserve the current LocalEvents brand identity.

## A. Shared authentication design

Create a consistent, polished authentication experience.

Improve:

- Card proportions.
- Page background.
- Heading hierarchy.
- Supporting text.
- Logo placement.
- Input spacing.
- Button sizing.
- Responsive layout.
- Footer spacing.

Keep the forms focused and distraction-free.

## B. Login page

Preserve:

- Email field.
- Password field.
- Existing labels.
- Existing input names and IDs.
- Existing form action and POST method.
- Existing error/info flash messages.
- Existing sign-up link.
- Existing password-visibility behavior if present.

Improve the password visibility button visually and accessibly without breaking its existing script or handler.

Do not add unsupported password reset or social-login functionality.

## C. Sign-up page

Preserve:

- Full name.
- Email.
- Password.
- Confirm password.
- Existing labels and input names.
- Existing form action and POST method.
- Existing required/minimum-length attributes.
- Existing error messages.
- Existing login link.

Improve field spacing, labels, helper text, button, and mobile layout.

Do not change authentication rules or validation.

# 10. Shared CSS and frontend assets

Inspect the existing shared stylesheets:

- `public/style.css`
- `public/auth.css`

Inspect any existing browser-side JavaScript used by the supplied pages, including password visibility behavior.

Prefer refining the existing shared styles rather than duplicating large amounts of CSS inside every EJS template.

Requirements:

- Reuse existing CSS variables.
- Keep selectors organized and understandable.
- Avoid unnecessary specificity.
- Avoid conflicting duplicate rules.
- Keep responsive breakpoints coherent.
- Preserve existing icon/font loading.
- Avoid adding dependencies.
- Do not remove styles used by pages outside the immediate redesign.
- Do not break existing CSS class names unless all references are updated consistently.

If a new frontend script is necessary for feed search/filter behavior, keep it small, clearly named, and limited to the feed page. Do not use it to call nonexistent backend endpoints.

# 11. Responsive design, accessibility, and interaction quality

Test the visual layout conceptually at:

- Wide desktop.
- Standard laptop.
- Tablet.
- Mobile phone.

Use intentional responsive layouts rather than simply shrinking desktop content.

Check:

- No horizontal overflow.
- No overlapping navigation.
- No clipped cards or panels.
- No distorted images.
- Readable text sizes.
- Comfortable touch targets.
- Consistent spacing.
- Proper mobile form widths.
- Accessible focus states.
- Sufficient color contrast.
- Semantic headings and landmarks.
- Correct labels for form controls.
- Accessible names for icon-only buttons.
- Meaningful image alt text.
- Keyboard-accessible links and controls.

Use restrained transitions. Respect `prefers-reduced-motion`.

Do not make important information available only on hover.

Preserve all real empty, error, success, disabled, and unavailable states.

# 12. Important discrepancy checks before implementation

The repository source may not exactly match screenshots or locally modified files.

Before editing, compare the attached source with the repository-aware understanding below:

- The application is EJS-rendered.
- The feed page is `views/feedPage.ejs`.
- The event detail page is `views/detail.ejs`.
- The organizer posting page is `views/organizerDashboard.ejs`.
- Participant registrations are in `views/registrationList.ejs`.
- User registration history is in `views/myEvent.ejs`.
- Authentication pages are `views/login.ejs` and `views/register.ejs`.
- Shared styles are `public/style.css` and `public/auth.css`.

Some older screenshots may show fields or payment UI not present in the current repository version.

**Always prioritize the actual current files attached to this Gemini session.**

If the current file includes a ticket price, preserve it. If it does not, do not invent one.

If the current file includes Chapa or another payment action, preserve it. If it does not, do not create one.

If a page or feature is not represented in the attached source files, report that clearly instead of fabricating a new implementation.

# 13. Final implementation instructions

After inspecting the files, make the UI improvements across all supplied pages.

Return complete updated files, not isolated snippets.

Preserve each original filename and extension.

Expected files, if supplied (the actual project may use different names; inspect the supplied files):

- `views/feedPage.ejs`
- `views/detail.ejs`
- `views/organizerDashboard.ejs`
- `views/registrationList.ejs`
- `views/myEvent.ejs`
- `views/login.ejs`
- `views/register.ejs`
- `success.js` (payment success/receipt page, if this is the actual filename and implementation)
- `public/style.css`
- `public/auth.css`
- Any existing frontend-only script that genuinely needs a UI-only update.

Do not return React code.

Do not return Vue code.

Do not return pseudocode.

Do not omit unchanged but necessary portions of a file when you are asked to provide the complete updated file.

If you cannot provide all files in one response, clearly list every file completed and every file still outstanding. Do not claim the task is complete until all supplied target files have been addressed.

Before finalizing, verify that:

1. EJS syntax and delimiters remain valid.
2. Existing EJS variables and conditions are preserved.
3. Existing routes and form actions are unchanged.
4. Existing input names and IDs are preserved.
5. Existing registration, cancellation, authentication, and upload behavior is preserved.
6. The feed search/filter UI does not call nonexistent APIs.
7. CSS class names match the updated markup.
8. Mobile layouts do not overflow.
9. No unsupported data or fake features were added.

# 14. Final report and integration notes

After providing the complete updated files, include a concise report with:

1. Summary of improvements for each page.
2. Shared design-system changes.
3. Feed search/filter behavior that works now using currently rendered data.
4. Future API integration points and proposed query parameters (`search`, `location`, `availability`).
5. Any features shown in screenshots but absent from the supplied source.
6. Any additional CSS or JavaScript files that must be saved alongside the EJS files.
7. Any visual issue that cannot be solved without a backend change.

Clearly separate completed frontend work from future backend work.

---

# Final direction

Deliver a coherent, polished, responsive LocalEvents experience across the feed, event details, organizer event-posting workspace, participant registrations, user event history, login, and sign-up pages.

**Improve the interface. Preserve the application. Do not rewrite the backend.**

The most important requirements are:

- Keep the existing EJS/Express architecture.
- Preserve all current routes, data bindings, and form behavior.
- Maintain the existing LocalEvents brand identity.
- Add a useful search and filter interface to the main feed page.
- Make every supplied page feel like part of one consistent product.


# 15. Payment success and receipt page — `success.js` (if supplied)

This page displays the payment confirmation and receipt after a customer completes payment through Chapa.

Inspect the actual `success.js` file first. Determine whether it is:
- An EJS view/template;
- An Express route/controller that sends HTML;
- Or another existing implementation.

Do not assume its structure or framework. Follow the actual source. Do not convert it to React, Vue, JSX, or another framework.

The current receipt screenshot looks like a plain browser-default HTML page. Redesign it as a polished, trustworthy LocalEvents payment confirmation and receipt page that matches the rest of the application.

## A. Strict payment safety boundary

This is a payment-related page. Preserve all existing payment and backend behavior exactly.

Do not modify:
- Chapa API integration;
- Payment verification;
- Payment callback handling;
- Transaction status logic;
- Payment reference generation;
- Transaction IDs or Chapa references;
- Database queries or updates;
- Booking/registration creation;
- Payment amount, currency, charge, or fee calculations;
- Authentication or session logic;
- Express routes or route paths;
- Redirect destinations;
- Existing server-side variables, data bindings, or receipt values;
- Existing receipt links and print behavior.

Do not simulate a successful payment or hardcode a success status.

Preserve all existing dynamic values and conditions exactly. Never replace real transaction details with examples.

If `success.js` combines route/controller logic and HTML output, preserve the route/controller logic and modify only the HTML/CSS presentation portion.

If a visual improvement would require a backend change, do not implement it. Explain the limitation separately.

## B. Receipt page structure and visual hierarchy

Create a centered, compact receipt experience with this structure, adapted to the actual existing markup and data:

1. LocalEvents brand/header area;
2. Payment status confirmation;
3. Short supporting message;
4. Receipt/transaction details card;
5. Existing next-step and print actions;
6. Small footer.

Use a sensible maximum width. Do not stretch the receipt across the entire desktop screen.

Use balanced whitespace and comfortable internal card padding. Ensure the page fits small screens without horizontal scrolling.

## C. Payment status confirmation

At the top, create a clear status area with:
- A tasteful success icon inside a subtle circular background, when the actual status is successful;
- A prominent heading such as “Payment confirmed”;
- A concise message explaining that the transaction was recorded.

Use the existing transaction status to determine the displayed state. Do not hardcode success.

If the existing file supports pending, failed, or other states, preserve those conditions and present them appropriately. Do not invent new payment states or change how status is determined.

Do not rely on color alone: show readable status text.

## D. Receipt information card

Place existing transaction information inside a well-designed card. Use a heading such as “Payment receipt” or “Transaction details”.

Preserve and present only the fields that actually exist in the supplied source. These may include:
- Amount paid;
- Payee/customer name;
- Email address;
- Payment method;
- Transaction status;
- Payment date;
- Transaction reference;
- Chapa reference;
- Charge/fee.

Presentation requirements:
- Make the amount paid visually prominent.
- Present status as a clear text badge using the real status.
- Use consistent label/value rows.
- Group related details with subtle dividers.
- Keep labels muted but readable and values clear.
- Allow long transaction references to wrap safely.
- Use a two-column label/value arrangement where appropriate on desktop, stacking neatly on mobile.
- Preserve the exact existing currency, amount, values, formatting logic, and dynamic bindings.

Do not add a field that is absent from the actual source.

## E. Correct product wording

Inspect the actual source for static wording that refers to an unrelated product or booking context.

If such wording exists, update only the static presentation copy so it correctly refers to LocalEvents and event registration/payment.

For example:
“Your payment has been recorded. Keep this receipt for your LocalEvents registration.”

Do not invent an event name unless the existing data provides it. Do not rename dynamic variables or modify backend data.

## F. Existing receipt actions

Inspect the source and preserve every existing action and its exact destination/behavior.

The current screenshot shows actions similar to:
- View my bookings/registrations;
- Back to the event feed;
- Print receipt.

Only style the actions that actually exist.

Recommended hierarchy:
- Make the most useful existing next step (for example, viewing registrations) the primary action.
- Present the existing return-to-feed action as secondary.
- Style the existing print action as a compact outlined or secondary button.

Do not invent routes, destinations, or new backend features. Do not remove existing actions.

## G. Print-friendly receipt

Preserve the existing print trigger, such as `window.print()` or the current print button behavior.

Where appropriate, add `@media print` styling:
- Hide navigation and non-essential interactive controls;
- Remove unnecessary shadows and decorative backgrounds;
- Use dark readable text on a white background;
- Keep all receipt details visible;
- Avoid clipping or splitting important receipt content across pages;
- Keep transaction references readable.

Do not add a new PDF-generation backend or replace the existing print behavior.

## H. Typography, spacing, and proportions

Use a deliberate typography hierarchy:
- Main confirmation heading: large and bold;
- Amount paid: prominent and bold;
- Receipt heading: medium and semibold;
- Field labels: smaller, muted, and clear;
- Field values: readable and slightly stronger;
- Supporting text: comfortable line height;
- Transaction references: compact but legible.

Use consistent spacing between the header, confirmation, receipt card, receipt rows, dividers, actions, and footer.

Avoid tiny text, cramped rows, excessive blank space, and oversized headings. Match card radius, button height, and other components to the rest of LocalEvents.

## I. Responsive behavior and accessibility

Support wide desktop, laptop, tablet, and mobile layouts.

Requirements:
- No horizontal overflow;
- No clipped transaction references;
- No overlapping actions;
- Receipt card fits small screens;
- Comfortable touch targets;
- Readable labels and values;
- Sufficient color contrast;
- Semantic headings and landmarks;
- Accessible names for icon-only controls;
- Visible keyboard focus states;
- Respect `prefers-reduced-motion`.

## J. Final checks for this page

Before finalizing, verify:
1. Existing JavaScript/Express logic is unchanged.
2. Existing EJS/template syntax remains valid.
3. Existing dynamic receipt fields and conditions are preserved.
4. Existing transaction status logic is preserved.
5. Existing links and destinations are preserved.
6. Existing print functionality still works.
7. No fake payment details or hardcoded transaction values were introduced.
8. Desktop and mobile layouts are usable.
9. Print output is readable.
10. The visual style is consistent with LocalEvents.

If CSS is added to or moved into a separate stylesheet, identify the exact file and provide all required CSS. Do not silently depend on a stylesheet that was not supplied.



# 16. Final delivery report

After returning the complete updated files, provide a concise report covering:

1. Improvements made to each supplied page, including the payment success/receipt page if supplied;
2. Shared design-system changes;
3. Feed search/filter behavior that works now using currently rendered data;
4. Future API integration points and proposed query parameters (`search`, `location`, `availability`);
5. Payment receipt presentation and print improvements;
6. Confirmation that payment processing, verification, transaction handling, routes, and database behavior were not changed;
7. Any features shown in screenshots but absent from the supplied source;
8. Any additional CSS or frontend JavaScript files that must be saved;
9. Any limitation that requires a backend or route change.

Clearly distinguish completed frontend work from future backend work.

---

# Final direction

Deliver a coherent, polished, responsive LocalEvents experience across every supplied page: event feed, event details, organizer dashboard and event-posting form, participant registrations, user event history, login, sign-up, and payment success/receipt.

**Improve the interface. Preserve the application. Do not rewrite the backend or payment system.**

The most important requirements are:
- Keep the existing EJS/Express architecture.
- Preserve all current routes, data bindings, form behavior, payment behavior, and transaction logic.
- Maintain and refine the existing LocalEvents brand identity.
- Add a useful search and filter interface to the main feed page.
- Make every supplied page feel like part of one consistent product.
- Make the payment receipt professional, responsive, and printable without changing payment processing.
