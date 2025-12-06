AMR LAB — Lab Management System (Static + Optional Serial)

This project is a ready-to-run **lab system** you can host on GitHub Pages or run locally.
Features:
- Patient login (index.html) using patient ID + name (reads data from data/patients.json)
- Patient report page (report.html) showing results
- Admin page (admin.html) for adding / editing / exporting patients (client-side localStorage / file export)
- WebSerial integration: floating Connect button to connect browser -> Arduino (send ON/OFF, read lines)
- Arduino example sketch in arduino/arduino.ino
- Optional Node.js server (server/) included as example for people who want a writable backend

How to use:
1. Unzip the package.
2. Put the content into a GitHub repository (recommended name: <username>.github.io or any repo and enable GitHub Pages).
3. Or run locally by opening index.html in Chrome (for WebSerial features) or running an HTTP server (recommended: `npx http-server`).
4. Admin can manage patients via admin.html (client-side); export the JSON to /data/patients.json and commit to repo if you want static data on GitHub Pages.
5. For full server functionality (writeable patients.json), see the optional `server/` folder; it requires Node.js.

Security notes:
- Do NOT commit secrets (Twilio tokens, etc.) into the repo.
- GitHub Pages hosts static content only; to send WhatsApp via Twilio or save files server-side you need a server.

