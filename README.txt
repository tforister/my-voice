MY VOICE - SETUP

Two files go together:
  my-voice-app.zip       the app. This goes on GitHub.
  dad-voice-file.json    his voice. This goes ONLY on the phone.

DO NOT PUT dad-voice-file.json ON GITHUB. The app's page is public, and anyone
who got that file could copy his voice. Keep it in Files, iCloud or a text message
to yourself. The app keeps it on the phone and never sends it anywhere.


TRY IT FIRST, WITHOUT GITHUB (optional)

On a Windows computer:
1. Right-click my-voice-app.zip > Extract All. Open the my-voice folder.
2. Double-click test-on-computer.bat. The app opens in the browser. Keep the black
   window open while you test. It needs Python, which it checks for.
3. Setup > My voice > Load voice file, choose dad-voice-file.json, then tap Hear it.

On a phone, with a temporary link:
1. On a computer, go to app.netlify.com/drop and drag the my-voice folder onto the
   page. Do not include dad-voice-file.json.
2. Open the link it gives you on the phone, and type the temporary password if asked.
3. Setup > My voice > Load voice file, choose dad-voice-file.json, then tap Hear it.
The link goes away after about an hour unless you make a free account to keep it.

The test address and the final one are separate, so the voice has to be loaded again
at the final one. To carry over your choices, use Setup > Safety copy > Save a copy.


PART 1. PUT THE APP ONLINE (free, on a computer)

1. Make a free account at github.com and create a new public repository named
   my-voice. If you already did this with the first version, open that one.
2. Unzip my-voice-app.zip. Open the my-voice folder, select everything inside it,
   including the engine folder, and drag it all onto the repository's upload page.
   Tap Commit changes.
3. Settings > Pages > Deploy from a branch > main > Save. After a few minutes the
   app is at https://YOURNAME.github.io/my-voice/

PART 2. PUT IT ON THE PHONE

1. Open that address on the phone.
   iPhone: use Safari, tap Share, then Add to Home Screen.
   Android: use Chrome, tap the three dots, then Add to Home screen.
2. Open it from the new icon. Do all the setup from the icon, not the browser tab.
   On iPhone the two keep separate storage.
3. Turn the volume up, type something and tap Speak. This is the phone's own voice.
   No sound on an iPhone? Turn off Silent Mode. It can mute the phone's own voice.

PART 3. ADD HIS VOICE

1. Get dad-voice-file.json onto the phone (AirDrop, email or text).
2. On Wi-Fi, in the app: Setup > My voice > Load voice file, and choose it.
   It downloads the voice maker once, about 165 MB. Keep the app open.
3. Tap Hear it on all three voices. Tap Use this one on the one most like him.
4. Tap Save all buttons in my voice.
5. In Setup > Buttons, tap a button to open it, then Hear it. If it sounds off, tap
   New take.

Setting up a second phone: on the first phone, Setup > Safety copy > Save a copy.
On the second phone, open the app and use Setup > Safety copy > Load a copy. It brings the voice, the
buttons and the takes you picked. The safety copy holds his voice too, so keep it
private.

PART 4. BEFORE RELYING ON IT

- Turn on airplane mode, close the app and open it again. Try some buttons, then
  type something new. Both should be in his voice.
- Save a safety copy and keep it somewhere other than the phone.

PART 5. ELEVENLABS, WHEN HE IS APPROVED (optional, best quality)

1. On the ElevenLabs website, create an API key. Allow only Text to Speech, and
   read access to Voices. Set a monthly credit limit on it.
2. In the app: Setup > My voice > ElevenLabs voice. Paste the key, tap Find my voice, choose
   his voice, tap Use this voice, then Test it. The buttons save themselves in the
   new voice. Keep the old voice: it is the backup when there is no internet.
Never put the key in the files on GitHub. If the phone is lost, delete that key on
the ElevenLabs website.

MAKING IT HIS OWN

- How fast he talks, and the pause before talking: Setup > My voice.
  If the first word gets cut off on a Bluetooth speaker, choose the Long pause.
- Typing box at the bottom (like Messages) or at the top, and what shows first: Setup > Home screen.
- How lively he sounds (ElevenLabs voice only): Setup > My voice > ElevenLabs voice.
  Pick Calmer, Normal or Livelier.
- Colors, and light or dark: Setup > Colors.
- Size of the typing and the buttons: Setup > Text size.

UPDATES

When the files on GitHub change, each phone picks up the new version the next time
or two the app is opened. The voice, buttons and settings stay on the phone. The
version is at the bottom of Setup.

WHICH VOICE SPEAKS, IN ORDER

1. A real recording, if the button has one.
2. Anything already saved in his voice. Instant, no internet.
3. ElevenLabs, if it is set up and there is internet.
4. His voice made on the phone. No internet needed.
5. The phone's built-in voice, so he is never left silent.
