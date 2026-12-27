# Gridline – Newsletter sign-up

A responsive Angular 22 form for customers who want energy news and product updates. It collects a first name, last name and email address. The local mock API confirms the submission without storing personal details or sending email.

[Run locally](#run-locally) · [Preview](#preview) · [Technical decisions](#technical-decisions) · [Accessibility](#accessibility-considerations) · [Code quality](#code-quality) · [Tests](#tests-and-build)

## Run locally

### Prerequisites and installation

The project was developed and tested with **Node.js 24.24.0** and **npm 11.21.3**. The npm scripts use the project's local Angular CLI, so a global CLI installation is optional.

```sh
git clone https://github.com/lano-vargas/juliano-vargas-uie-signup-form.git
cd juliano-vargas-uie-signup-form
npm ci
```

### Terminal 1 — Start the mock API first

Leave this process running on port 3000.

```sh
npm run start:api
```

### Terminal 2 — Start Angular

Open a second terminal in the project directory.

```sh
npm start
```

Open [localhost:4200](http://localhost:4200). The Angular development server forwards requests under `/api/` to the mock server on port 3000.

## Try the form

Use fictitious customer details. The local mock server runs on port 3000 and does not send email. To confirm the request reaches it, open the browser’s Network panel and filter by `signup`.

- Submit an empty form to see the validation messages.
- Enter a name and an address such as `alex@example.com`. During submission the form is disabled for 1.5 seconds so you can see the loading state. A successful `POST /api/signup` returns HTTP 200 and the form displays a confirmation.
- To test recovery, reload the page, stop the mock API and submit valid details. Restart the API and retry without re-entering the details.

## Technology stack

These are the versions used for local development and testing. Run `npm ci` to install the dependency versions recorded in [package-lock.json](package-lock.json).

| Tool           | Version | Role                                                    |
| -------------- | ------- | ------------------------------------------------------- |
| Node.js        | 24.24.0 | Development runtime and mock HTTP server                |
| npm            | 11.21.3 | Dependency installation and project scripts             |
| Angular        | 22.3.4  | Standalone components, Signal Forms and HttpClient      |
| Angular CLI    | 22.3.2  | Development server, builds and test runner integration  |
| TypeScript     | 6.0.3   | Typed form model, field configuration and API contracts |
| RxJS           | 7.8.2   | HTTP observables and `firstValueFrom()`                 |
| Dart Sass      | 1.108.2 | SCSS compilation                                        |
| ESLint         | 10.17.0 | Static analysis                                         |
| angular-eslint | 22.9.0  | Angular and template accessibility rules                |
| Prettier       | 3.10.3  | Consistent code formatting                              |
| Cypress        | 16.7.0  | Browser testing with a stubbed signup response          |
| Vitest         | 5.1.2   | Unit and component tests                                |
| jsdom          | 31.3.0  | DOM environment for component tests                     |

## Technical decisions

### Component responsibilities

The [page layout](src/app/app.html) brings together the branding, illustration and sign-up panel. Each part has a separate responsibility.

| Component or service                                   | Responsibility                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| [Signup](src/app/signup/signup.ts)                     | Owns the form model, registers validation rules and handles submission outcomes |
| [Input](src/app/input/input.ts)                        | Renders a labelled control, its required indicator and validation feedback      |
| [WindTurbines](src/app/wind-turbines/wind-turbines.ts) | Manages the illustration and its pause state independently of the form          |
| [SignupApi](src/app/service/signup-api.ts)             | Sends the typed POST request and returns an observable to the caller            |

### Signal Forms and submission state

A writable signal holds the customer details. Angular's `form()` builds a field tree from that model, giving each input access to its value, validation errors and interaction state.

The [form template](src/app/signup/signup.html) uses `FormRoot` to run the submission action. While the request is pending, `submitting()` disables the fieldset and changes the button text to “Subscribing...”. This keeps the displayed values consistent with the submitted payload.

A computed signal derives the confirmation state from the success message. There is no separate success flag to keep in sync. If the request fails, the form remains visible with the customer's entries intact.

### Adding another question

The [field configuration](src/app/signup/signup.config.ts) defines labels, input types, autocomplete hints, required flags and optional patterns. The template loops over these definitions using `@for` and tracks each field by key. Typing that key as `keyof SignupRequest` catches misspelled property names during compilation.

To add another text input, such as a company name:

1. Add the property to [SignupRequest](src/app/signup/signup.model.ts) and initialise it in the signup model.
2. Add a field definition with its label and validation rules. The existing input component handles the markup.
3. Update the request tests and, if the field is mandatory, the mock server's required fields.

The current renderer supports text and email inputs. A checkbox or select would need its own control markup and an appropriate value type.

### Responsive layout and styling

The mobile layout stacks the illustration, name fields and email input vertically. CSS Grid places the names side by side from `33.75rem` and moves the illustration beside the form from `53.75rem`. Flexbox aligns smaller groups such as the button text and arrow.

[CSS custom properties](src/styles/_tokens.scss) keep colours, spacing, typography and focus styles consistent. [Sass variables](src/styles/_breakpoints.scss) share breakpoint values across component media queries. The SVG turbines use CSS animations, so they need no animation library.

### HTTP integration and environments

The form initiates a single `HttpClient.post()` operation on valid submission. RxJS `firstValueFrom()` subscribes to the response observable and lets the form await the result. Editing an input does not trigger a request.

The service imports the [default environment](src/environments/environment.ts). Angular CLI substitutes the [development environment](src/environments/environment.development.ts) through the file replacement in [angular.json](angular.json). Both currently use the relative URL `/api/signup`.

The [development proxy](proxy.conf.json) forwards the request to Node.js on port 3000. A production deployment needs its own API routing. Environment values are bundled into the browser application and must contain only public configuration.

## Accessibility considerations

- **Labels and autofill.** Each label's `for` matches its input's `id`. Selecting the label focuses the field. The autocomplete values `given-name`, `family-name` and `email` help browsers fill in customer details.
- **Validation feedback.** The [input template](src/app/input/input.html) displays the first error when a field is invalid and touched. It sets `aria-invalid` and links the input to its error through `aria-describedby`. A polite live region announces updated feedback. Text explains the error alongside colour changes.
- **Keyboard access.** Native inputs and buttons support keyboard navigation and visible focus indicators. The animation control can be operated independently of the form.
- **Submission feedback.** The form exposes its busy state through `aria-busy`. Failed submissions use `role="alert"`, while the confirmation uses `role="status"`.
- **Motion preferences.** The blades rotate only when the browser reports `prefers-reduced-motion: no-preference`. Users can pause and resume them manually. With reduced motion enabled, the illustration stays still and the pause control is hidden.

## Mock API

The [Node.js server](mock-api/server.mjs) accepts JSON at `POST /api/signup`. To exercise the endpoint through Angular's proxy, leave both servers running and use a third terminal.

```sh
curl -i http://localhost:4200/api/signup \
  -H 'Content-Type: application/json' \
  -d '{"firstName":"Alex","lastName":"Taylor","email":"alex@example.com"}'
```

| HTTP response   | Behaviour                                                                             |
| --------------- | ------------------------------------------------------------------------------------- |
| 200 OK          | Returns `{"message":"Thank you for subscribing."}` after a simulated 1.5-second delay |
| 400 Bad Request | Rejects malformed JSON or a missing, blank or non-string required value               |
| 404 Not Found   | The mock server received an unsupported method or route                               |

The browser checks email format and surrounding whitespace in names. The mock server checks that all three values are non-empty strings after trimming. It does not verify email ownership or store subscriptions.

## Code quality

Run the checks from the project root. Neither check requires a running server.

| Command                | Purpose                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run lint`         | Check TypeScript and Angular templates, including accessibility rules |
| `npm run format:check` | Report formatting differences without changing files                  |
| `npm run lint:fix`     | Apply automatic fixes supported by the configured ESLint rules        |
| `npm run format`       | Rewrite supported files using the project's Prettier settings         |

The last two commands edit files. Review the changes with `git diff` before committing. Prettier skips the npm-generated lockfile.

## Tests and build

### Cypress browser test

Start Angular with `npm start`. With [localhost:4200](http://localhost:4200) running, use a second terminal to run `npm run e2e` headlessly or `npm run e2e:open` for the interactive demo.

The [signup test](cypress/e2e/signup.cy.ts) fills in the form, checks the outgoing POST body and verifies the visible confirmation. Cypress supplies a 200 response, so this test runs without the Node.js mock server. Only the interactive demo adds pauses between fields and a simulated response delay.

### Unit and component tests

The nine Vitest tests run without either development server. To check the complete browser-to-server flow, follow [Try the form](#try-the-form).

| Command                     | Purpose                                            |
| --------------------------- | -------------------------------------------------- |
| `npm test`                  | Run Vitest in watch mode during development        |
| `npm test -- --watch=false` | Run the suite once                                 |
| `npm run build`             | Create an optimised production build under `dist/` |

The [form tests](src/app/signup/signup.spec.ts) cover empty submission, invalid email feedback and retry after a failed request. The [service tests](src/app/service/signup-api.spec.ts) use Angular's HTTP testing utilities to check the request method, payload, response and error propagation.

For a manual accessibility check, navigate the form with Tab and Shift+Tab, submit empty fields, and correct each error. Toggle reduced motion in the operating system and check that the blades stop and the pause button disappears.

## Preview

### Desktop

![Two-column layout with the wind turbines beside the form](docs/images/desktop.png)

### Tablet

<img src="docs/images/tablet.png" alt="Turbines above the form with first and last name side by side" width="580">

### Mobile

<img src="docs/images/mobile.png" alt="Single-column form with the turbine illustration above it" width="333">
