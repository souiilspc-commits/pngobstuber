PNGTuber Phone + PC (Android / Zorin Linux)

WHAT'S INCLUDED
- phone.html: Android microphone page
- pc.html: PC character display / receiver page
- server.js: local server that relays microphone LEVEL only (not audio recordings)

IMPORTANT
Android Chrome requires a secure HTTPS origin to grant microphone access. A normal
http://192.168.x.x address usually will not work. The easiest option is to use a
Cloudflare Quick Tunnel (or another trusted HTTPS tunnel) to expose the local server.
The phone and PC can then communicate over Wi-Fi or USB tethering as long as the
phone can reach the internet and the tunnel remains running.

INSTALL ON ZORIN
1. Install Node.js and npm if not already installed.
2. Extract this ZIP to a folder, open Terminal in that folder.
3. Run:
     npm init -y
     npm install ws
     node server.js
4. On the PC, open:
     http://127.0.0.1:8080/pc.html
5. In a second terminal, start a Cloudflare Quick Tunnel:
     cloudflared tunnel --url http://localhost:8080
   Follow the official cloudflared installation instructions if it is not installed.
   It will print an HTTPS URL like https://something.trycloudflare.com
6. On Android Chrome, open:
     https://something.trycloudflare.com/phone.html
   Replace the example host with the URL printed by cloudflared.
7. Tap Start phone microphone and allow microphone access.
8. On the PC page, upload your idle and talking PNGs (and optional blink images).
9. In OBS add a Browser Source with URL:
     http://127.0.0.1:8080/pc.html
   Set the source dimensions to your canvas (e.g. 1920 x 1080).

USB AND WI-FI
- Wi-Fi: keep both devices on the same Wi-Fi; the HTTPS tunnel works across it.
- USB: enable Android USB tethering and connect the phone to the PC. Keep the tunnel
  running; this lets the phone reach the same hosted phone page through HTTPS.
- This app sends only a small microphone-level number to animate the character.
  It does not stream or record your voice.

NOTES
- The PC receiver page is designed for a Browser Source and transparent background.
- Upload character images in the PC page. The app currently uses idle/talking/blink
  states and does not extract images from the old HTML automatically.
- Keep the server and tunnel terminals open while using it.
