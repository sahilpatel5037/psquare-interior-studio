/* P Square Interior Studio — THE one settings file. Edit values here only. */
window.PSQ_CONFIG = {
  // LAUNCH COUNTDOWN (the screen people see at the main address before launch; ?preview=1 always shows the full site).
  // null = "Launching soon — after Diwali" screen with no numbers. To start the countdown, put the date + time (India time) in quotes,
  // e.g. LAUNCH_AT: "2026-11-15T10:00:00+05:30" — numbers count down and at zero the site opens by itself with the reveal.
  LAUNCH_AT: "2026-11-21T00:00:00+05:30",
  // Line under the countdown. "" hides it.
  LAUNCH_NOTE: "Something beautiful is on its way. See you after Diwali.",
  // Studio phone number (used for Call AND WhatsApp). Leave "" until the real number is known —
  // buttons then show a neutral "number coming soon" state. Example: "+91 98765 43210"
  PHONE: "+91 97231 51622",
  // Optional: a different WhatsApp number (digits with country code, e.g. "919876543210"). "" = use PHONE.
  WHATSAPP: "",
  ADDRESS: "K Raheja Rd, Gandhinagar, Gujarat 382426",          // shown in Contact + footer (placeholder until the full address is known)
  CITY: "Gandhinagar",
  MAP_URL: "https://maps.app.goo.gl/EPGCdgfmAa5Q4Gja9",
  // YOUTUBE. The Videos section, nav link and footer link stay hidden until YOUTUBE_LIVE is true.
  // Set it to true once the first video on the channel is public. Adding ?yt=1 to the page address previews it any time.
  YOUTUBE_CHANNEL_ID: "UCEKEUmKBJjbcc55vNHW8fPg",
  YOUTUBE_URL: "https://www.youtube.com/@psquareinteriorstudio",
  YOUTUBE_LIVE: false,
  INSTAGRAM: "https://www.instagram.com/p_square_interior_studio/",
  GOOGLE_REVIEWS_URL: "",                   // "" hides the "Read all reviews" button
  // Studio walkthrough loop (always starts muted; a Sound button appears when STUDIO_VIDEO_HAS_SOUND is true) + its poster. Swap both here to change the video.
  STUDIO_VIDEO: "assets/media/office-studio.mp4?v=pro4",
  STUDIO_POSTER: "assets/img/studio-v3.jpg",
  STUDIO_VIDEO_HAS_SOUND: true,             // true = show the gold Sound on/off button (video still starts muted)
  // OUR TEAM section. One entry per person, shown in this order. Leave name/role "" to show "coming soon";
  // photo = a square .jpg (~600x600) copied into site/assets/img/, written as "assets/img/" + its file name; "" = gold silhouette.
  // Example: { name: "Full Name", role: "Their role", photo: "assets/img/" + file name, e.g. the path of team-photo-1.jpg }  (then re-run build_private.py)
  TEAM: [
    { name: "Parth Patel", role: "Founder", photo: "assets/img/team-parth.jpg" },
    { name: "Poonam Patel", role: "Co-Founder", photo: "assets/img/team-poonam.jpg" },
    { name: "Neel Patel", role: "Interior Designer", photo: "assets/img/team-neel.jpg?v=2" },
    { name: "Ridham Patel", role: "Interior Designer", photo: "assets/img/team-ridham.jpg" }
  ]
};
