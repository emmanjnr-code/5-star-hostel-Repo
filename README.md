# 5 Star Hostel — React source

This is a runnable Vite + React version of the 5 Star Hostel website. The UI, slider, room selection, floor selector, and enquiry form are editable in `src/App.jsx`; the styling is in `src/App.css`. The three room photos are local files in `src/assets/` and are imported by the component.

## Run it in VS Code

1. Install Node.js if it is not already installed.
2. Open this project folder in VS Code.
3. Open the integrated terminal and run `npm install`.
4. Start the development server with `npm run dev`.
5. Open the local address Vite prints in the terminal.

To create a production build, run `npm run build`.

The enquiry form opens a prefilled WhatsApp message to the configured hostel number; the visitor must press Send in WhatsApp. An email fallback is also shown. The project does not include a booking backend or live availability data. Room availability is confirmed by the hostel.
