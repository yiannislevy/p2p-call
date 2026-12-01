# Changelog

Every release is tagged and can be put live again from the Actions tab
("Deploy a version (rollback)").

## v1.20.2

- **Fixed: no picture on an iPhone receiving H.265.** Video from Chrome on a Mac arrived on
  an iPhone (decoded, 1080p) but never showed. When a picture stays black even after it is
  redrawn and it arrives as H.265, that device now switches to H.264, reconnects in a moment,
  and remembers it for future calls. Copy diagnostics notes it ("H.265 off on this device").
- **A quiet hint for iCloud Private Relay and VPNs.** When this device seems to go through
  one, the reason given when someone can't connect, and the network line in Call details,
  say so and how to turn it off for the site (on iPhone: page menu, Show IP Address).

## v1.20.1

- **Fixed: the network check missed iCloud Private Relay and similar.** When each public
  helper sees a different internet address (iCloud Private Relay and many VPNs do this), the
  network was reported as open. It is now reported as strict, and Copy diagnostics says so
  next to the public addresses. The check page explains it, with what to change on iPhone.

## v1.20.0

- **New camera zoom: drag the chip.** The wheel is gone. The small zoom chip above the bar
  shows the zoom (1×). Press it and drag sideways: it opens into a slim ruler that slides
  under your finger (left to zoom in), with a light tick of the phone at 1×, 2×, 5× where
  the phone can, and closes again when you let go. A tap goes back to 1×. With a keyboard,
  the arrow keys step through 1.2×, 1.5×, 2×… Only where the camera can zoom.

## v1.19.1

- **Fixed: swapping views in a 1-on-1.** Tapping your own video put it in a small box in the
  corner and left the rest of the screen empty. Your video now takes the whole screen, with
  theirs small at the top right, and tapping that swaps back.
- Your own small video always fills its frame.

## v1.19.0

- **New look, step 5 of 5: call details and help messages.** The redesign is complete.
  - **Call details** is now a sheet from the bottom (a centred panel on computers): swipe it
    down, tap outside or tap ✕ to close.
    - **Data saver** with a caption that says what each choice really does: Auto turns on by
      itself on mobile data (on phones that report it), On uses about a sixth of the data, Off
      keeps full quality.
    - **Connections:** one row per person, you first: direct or passed along, good or weak,
      the data rate, and the picture size and format ("360p · VP8", or Audio only).
    - **Copy diagnostics**, which says Copied, with a line on what it includes.
  - **Help messages** share one calm card: what happened, where to allow it on this device,
    and what to tap. When only the camera is refused or busy, **Join with audio only** goes
    straight in. Links opened inside Instagram, Messenger and similar apps get a **Copy link**
    button to paste into Safari or Chrome.

## v1.18.0

- **New look, step 4 of 5: the call.**
  - **Four controls** in a frosted bar: microphone, camera, invite, leave (an outlined
    button). Float moved to the top right; flip camera sits on your own video.
  - **1-on-1:** their video fills the screen, their name and the call time are in small chips
    at the top left (the time opens the details), you are small at the top right. Small teal
    bars beside their name show when they talk.
  - **Groups:** a header with the room, how many people and how long; a grid of tiles with
    your own among them, labelled You; a thin teal ring around whoever is talking; initials
    on a tile whose camera is off.
  - **Weak connection** shows as a small badge with a signal icon, and that picture dims.
  - **Reconnecting** keeps the last picture, dimmed, under a calm "Reconnecting…".
  - The zoom wheel and "Problem? Copy diagnostics" stay, restyled to match.

## v1.17.0

- **New look, step 3 of 5: before joining.** The room's name sits in the header, with a
  small "1 in call" marker when someone is already there. A taller camera preview marked
  "Preview", with microphone, camera and flip-camera buttons on it (flip only where the
  device has two cameras). With the camera off, the preview shows your initials, as the
  others will see you. Below: your name, who is already in the call, and one Join button.

## v1.16.0

- **New look, step 2 of 5: rooms, adding a room, inviting.**
  - The rooms screen has a clear title and two sections: **In a call now**, a card per room
    with a call going on, saying who is in it and for how long, with a Join button; and your
    **saved** rooms in one tidy list, each with its invite button.
  - First open explains the app in one line, with Add a room and Paste an invite link.
  - Adding a room: one screen with a switch between **New room** and **Paste invite**. The
    password is hidden until you show it. **Save and join** goes straight to the room;
    **Save for later** keeps it for another time. Pasting a single invite link opens that room.
  - The invite panel (on computers, or where the phone's share sheet isn't available) names
    the room, copies the link at once and says so, with a Share button where there is one.
  - Forget all rooms asks first, in a calm sheet instead of a browser pop-up.
- **How long a call has run.** People in a call now also say when they joined, so the rooms
  screen can show it. Older versions still show who is in, just without the time.

## v1.15.0

- **New look, step 1 of 5: the foundations.** Every colour, type size and corner now comes
  from one set of design tokens: cool greys, graphite for main buttons, teal only for live
  things (who is in a call, who is talking), red only for leaving and errors. Light and dark
  both follow the phone's setting, and every text colour meets the WCAG AA contrast level.
- **New logo and icons.** Two overlapping call windows, one for each person. New app icons
  for the home screen, a sharp favicon in the browser tab that follows light and dark, and a
  redrawn, lighter icon set.
- **Calmer controls.** Lighter type (two weights only), hairline outlines, soft glass chips
  over video, an outlined Leave button instead of a red disc, and consistent hover, press and
  keyboard-focus states everywhere. All motion stops when Reduce Motion is on.
- **Lighter page.** Comments are left out of the served files, so the page downloads less
  than before (about 43 KB compressed instead of 49 KB), new icons included.

## v1.14.0

- **Copy diagnostics.** A small "Problem? Copy diagnostics" link under the room's name copies
  everything useful for working out a problem, ready to paste anywhere: version, device,
  how the page is running (browser, home screen app, an app's built-in browser), network
  type and quality, this device's public address, each person's link, path and what is
  arriving, and the connection log. It turns yellow when something keeps going wrong
  (repeated reconnecting, someone who can't connect, floating failing).
- **The phone's own share sheet.** On phones, Invite opens the share sheet straight away
  (AirDrop, Messages, Copy…), instead of a panel first.
- **Float on iPhone.** The floating video is now started from the tap on Join, so it is ready
  when you float. In the home screen app, where Apple doesn't allow floating, the button
  says so and points to Safari instead of failing.
- **Connection log.** A new link's states are recorded from its first moment, to pin down
  links that open and close again in a loop.

## v1.13.0

- **Sharing sends the page.** Share now hands over the link itself rather than a text that
  contains it, so AirDrop opens the room on the other phone (instead of saving a note) and
  chat apps show it as a link.
- **The room's name in the address bar during a call** (never its password). Sharing or
  bookmarking that address works: people who have the room saved go straight to it, anyone
  else is asked for the room's password first. Outside a call the address stays clean.

## v1.12.0

- **Camera zoom, like FaceTime and the iPhone camera.** A button above the bar shows the zoom
  (1×); tap it for a wheel to turn with one finger, with stops (1×, 2×, 5×…) to tap. It
  zooms the camera itself, so the others see it too. It shows where the camera can zoom
  (phones; most laptop cameras can't) and never goes outside the range the camera reports.
- **Pinch to zoom is gone.** In a web app the pinch zoomed the whole page instead.
- **Float on iPhone.** iPhones hold back a video they consider hidden, and the floating
  video was hidden, so floating failed there. It is now a real video tucked behind the first
  tile, and if it still isn't ready, the talker's own video floats instead. A failure is
  noted in the connection log with its reason.

## v1.11.0

- **Data saver.** Much lighter video (about 480p) to spare mobile data plans, for what you
  send and what you receive. Auto turns it on where the phone says it is on mobile data
  (Android); iPhones don't say, so there it is a switch in the connection details. The
  details show roughly how many megabytes a minute the video takes, and the call header
  says "Data saver" while it is on.
- **"Weak connection" on the tile** while someone's link is wobbling, instead of a silently
  frozen picture.
- **Smaller video at the same quality.** Where both devices have H.265 (HEVC) in hardware
  (iPhones, and Chrome on supported hardware), calls now use it; otherwise nothing changes.
  The connection details now show the video format and how much data it takes.
- **Clear help when the camera or microphone is refused**: why, and exactly where to allow
  it on iPhone (Safari, home screen app, Chrome), Android, Mac and Windows. A camera that is
  blocked is no longer reported as missing, and Try again also retries the camera.
- **Pinch to zoom** into someone's video, move around with one finger, double tap to zoom
  back out.

## v1.10.0

- **Port knocking for strict mobile carriers.** Some carriers give a phone a new public port
  for every destination, so a home router drops its packets. They usually hand each phone a
  small block of ports, though. If a connection hasn't come up after 2.5 seconds, the app now
  also checks the ports around the one the other side reported (up to 128 small checks,
  once), which lets the phone's packets through from whichever port it got. Calls that
  connect normally send nothing extra.
- **No more false "your network blocks calls".** The network check now says blocked only
  when it really finished without finding a public address, not when a slow mobile
  connection ran out of time.
- **Opened inside Messenger, Facebook or Instagram?** The room now says to open it in
  Safari or Chrome, which handle calls better than those apps' built-in browsers.

## v1.9.3

- **Fewer "Reconnecting…" loops on mobile.** When a connection briefly reports
  "disconnected" (common on mobile networks: a signal dip, a handover), the connection
  library closed it after 5 seconds, and the app rebuilt everything after 12. Browsers
  usually recover from these dropouts by themselves, so both now wait: the library closes a
  wobbling connection after 25 seconds, and the app counts it as down only after 20.
- **Connection log.** "Copy connection log" in the connection details copies a timeline of
  every connection (states, how it is connected, round-trip time) and of every reason the
  app reconnected, to send when calls misbehave. It holds no addresses or passwords and is
  kept only in memory.

## v1.9.2

Paste invite links, clearer:

- The main button is now **Paste from clipboard**: one tap reads what you copied and adds
  the rooms. If the clipboard has no links, it says how to get them.
- Pasting or typing into the box shows straight away which rooms it found (and which you
  already have), and the button says what it will do: "Add 3 rooms". It can't be pressed
  while there is nothing to add, and only one button is black at a time.
- From "Add a room", "Have invite links? Paste them instead" leads to the same screen.

## v1.9.1

- Floating video: switching between people now uses the way an iPhone (iOS 26.5) was seen to
  handle cleanly: 10 switches in a row, the floating window never closed.

## v1.9.0

Rooms screen:

- **Paste invite links** adds rooms from one or more pasted links, or from a whole message
  someone sent. Paste reads the clipboard in one tap.
- **Copy all rooms** (under Edit) copies every room as an invite link, to paste in another
  browser or the home screen app, which keep their rooms separately.
- Under Edit you can give a room your own name (only on this device; the room and its
  invite link stay the same for everyone), and move rooms up or down.

## v1.8.0

Calls that connect more often, and clearer voice on bad connections. Still no server:

- **Passed along by someone in the call.** When two people can't connect to each other
  directly (both on networks that block it) but both are connected to a third person, that
  person's phone passes each one's video and sound to the other. Nobody sees anything they
  wouldn't see in the call anyway. The details panel says who is passing whom along. This
  fixes "they can see each other but I can't see them".
- **Voice that survives lost packets.** Each bit of sound also rides along in the next
  packet (audio redundancy), where both phones support it, so a lost packet no longer
  cuts a syllable.
- The network check now also tells whether you have IPv6, which is how two phones on mobile
  data usually manage a direct connection.
- Talking outlines are measured per voice, so they stay right for someone passed along.

## v1.7.0

Floating video, for doing other things during a call (iPhone first):

- A Float button in the call puts the video in a small window that stays over other apps,
  like FaceTime. It shows whoever is talking and switches calmly between talkers; someone
  with their camera off is shown as a card with their initial. P on a keyboard.
- While you are in another app you stay heard and keep hearing everyone (checked on an
  iPhone with iOS 26). The phone pauses your own camera; the others see "In another app".

## v1.6.3

Two causes of black video and missing sound, found in the code and fixed at the source:

- The connection library could skip the update that offers your camera and microphone to
  someone, when it came in while the previous update was still finishing. Your own app now
  checks that everything it sends was really offered, and offers it again if not.
- Video could arrive and be decoded while the screen stayed black (Safari can do this when
  a camera is added to a stream it is already showing). The app now counts the frames each
  tile actually shows, and points the tile at the video again when they stop.

## v1.6.2

Fixes for black video and missing sound:

- If video or sound from someone never arrives, or stops, while the connection is up, the
  app asks their app to send it again (spaced out, at most three times).
- A camera or microphone that stops on its own (an iPhone interruption, another app taking
  the camera) is replaced with a fresh one automatically; the others keep seeing you.
- Someone in another app whose phone paused their camera is shown as "In another app"
  instead of a frozen or black picture, and comes back on their own.
- A video the browser paused is restarted, or "Tap to turn on sound" is offered.

Also: tests run four times faster in CI (parallel jobs, short timers in test builds).

## v1.6.1

Fixes:

- Refreshing the page no longer loses the room. Before joining, you stay on that room's
  screen (invites included). In a call, the app rejoins on its own with your mute and camera
  state, and the others see "Reconnecting…" for a moment instead of you leaving and joining.
  The room is remembered in that browser tab only, and forgotten when the tab closes.
- Closing the tab mid-call: the others now drop you within about 20 seconds (it can't be told
  apart from a refresh, so they wait briefly first).
- Someone in the room for a while could miss people who joined later. The app now notices
  people whose phones say they are in the room but who are not connected, rejoins to pick
  them up (at most twice), and otherwise says once who can't connect and why. Connection
  details list them.

## v1.6.0

- Tap your own small video to swap it with the big one (in a group, you take the big spot);
  tap again to swap back. Someone joining or leaving returns to the normal view.
- Keyboard on computers: M mute, V camera, S swap, I invite (copies the link), D connection
  details, Esc closes. Ignored while typing and with Ctrl/Cmd. Buttons show their key on hover.
- Fixed: leaving a call and joining the same room again straight away could fail with
  "Could not join" (since v1.3.0). Joining now waits for the previous call to finish leaving.

## v1.5.0

- See who is talking: the tile of whoever is speaking gets a thin blue outline, and your own
  small video does when you speak. Muted people are never outlined.
- Uses the voice level the browser already measures, averaged between checks so short
  words count; nothing extra is sent.

## v1.4.0

- Sharper video: the camera now captures in Full HD (1080p). Ceilings per person you send to:
  2 people 4 Mbps at 1080p, 3 people 2.5 Mbps at 720p, 4 people 1.6 Mbps at 720p,
  5-6 people 1 Mbps at 540p. Total upload stays around 4-5 Mbps. These are ceilings; on a
  weak connection the browser lowers them by itself.
- Clearer voice: 64 kbps for audio, about twice the usual default (measured 25 -> 50 kbps).
- Connection details now show the video actually arriving from each person, e.g. "1080p, 30 fps".

## v1.3.0

- Auto-reconnect. Switching from wifi to mobile data, a tunnel or a weak signal no longer
  ends the call: the app repairs broken links on its own and, if every link stays dead,
  quietly rejoins the room. Your screen shows "Reconnecting…", then "Reconnected".
- The others keep your tile with "Reconnecting…" instead of seeing you leave and join again.
  If your phone is gone for good, you are removed once it stops saying "here" in the room.
- If a link between two people cannot come back while both are still in the room, one of
  them quietly re-establishes it, so nobody ends up unable to see someone.
- Leaving with the button is still shown to everyone straight away.

## v1.2.0

- See who is in a call before joining: rooms with people in them show their initials,
  a blue dot and "Peer B and Peer A are in the call", live, on the rooms screen and on the
  screen before joining.
- Works without any server or direct connection: people in a call post small notes through
  the same relays, encrypted with the room password, so relays cannot read who is in.
- Someone whose phone loses signal disappears from the list on their own within about a minute.

## v1.1.0

- Invite now copies the link at once. A small panel shows the link, with a separate
  "Share via…" button for sending it through apps.
- Network check: before joining, the app warns if the network blocks direct calls.
  If someone cannot connect, the message says which side is blocked and what to do.
- Connection details: tap the people count during a call to see each person's
  connection (same network or over the internet) and your network type.
- Version number shown at the bottom of the rooms screen.
- Every file is tied to its release, so a phone never mixes old and new files.
- Kept out of search engines.
- Automated tests, versioned releases, test-gated deploys and one-click rollback.

## v1.0.0

- First release: password-protected rooms, invite links, peer-to-peer encrypted video
  for up to 6 people, mute, camera, flip, home-screen app on iPhone.
