# mtm6407-contact-book-terh0011

A single-page contact book built with **Vite**, **Vue 3** and **Vue Router**. Contacts are saved in the browser's `localStorage`.

## Features

- Contacts listed alphabetically by last name, grouped by letter
- Live filter by first and/or last name (kept in the URL as `?q=`)
- Contact details view showing all of a contact's information
- Create, edit and delete contacts, with form validation
- Sample contacts on first launch

## Routes

| Path | View |
| --- | --- |
| `/` | Contact list (start view) |
| `/contacts/new` | New contact form |
| `/contacts/:id` | Contact details |
| `/contacts/:id/edit` | Edit contact form |

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
```
