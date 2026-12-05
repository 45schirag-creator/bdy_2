/**
 * ============================================================================
 * CELEBRATION EDITION — INTERACTIVE BIRTHDAY GIFT TEMPLATE CONFIG
 * ============================================================================
 * Finalized for Harsh ("Sherrr")'s 21st Birthday — From Yukti ♥
 * ============================================================================
 */

window.BDAY_CONFIG = {
  /**
   * 1. VISUAL THEME PRESET
   * Options: "midnight-neon-rose" | "sunset-peach" | "cyber-party"
   */
  theme: "midnight-neon-rose",

  /**
   * 2. RECIPIENT DETAILS (Used across Reveal, Envelope, and Finale Certificate)
   */
  recipient: {
    name: "Harsh",
    nickname: "Sherrr",
    ageOrMilestone: "LEVEL 21 UNLOCKED 👑",
    heroTagline:
      "My favorite person, my safest place, and the best part of every single day.",
  },

  /**
   * 3. STAGE 1 — LIVE CALENDAR COUNTDOWN & DRAMATIC UNLOCK
   */
  countdown: {
    enabled: true,
    targetDateISO: "2026-12-05T13:00:00+05:30",
    showZeroTimerOnUnlock: false,
    lockedBadge: "JUST FOR YOU ♥",
    lockedTitle: "Almost Your Day, Sherrr ♥",
    lockedSubtitle: "Counting down every second until you turn 21...",
    lockedButtonText: "Unlocks at 12:00 AM ⏳",
    unlockedBadge: "6TH DECEMBER • IT'S FINALLY TIME ✨",
    unlockedTitle: "Happy 21st Birthday, My Sherrr ♥",
    unlockedSubtitle:
      "Turn up the volume — Yukti made a little world just for you.",
    proceedButtonText: "Unlock Your Surprise ♥",
  },

  /**
   * 4. AUDIO SETUP (Spotify-Style Floating Pill + Auto-Starts on Stage 1 Unlock)
   */
  audio: {
    enabled: true,
    trackTitle: "Barsaat",
    artistName: "For My Sherrr ♥",
    audioUrl: "./assets/Lover.mp3/Barsaat.mp3",
  },

  /**
   * 5. STAGE 2 — INTERACTIVE CAKE & CANDLE WISH MOMENT
   */
  cakeMoment: {
    enabled: true,
    promptText: "Close your eyes, make a wish & blow the candles, Sherrr 🎂",
    afterBlowQuote:
      "Whatever you just wished for, Harsh — I hope it comes true, and I get to be right beside you for all of it ♥",
    nextButtonText: "Next Surprise →",
  },

  /**
   * 6. STAGE 3 — POP THE BALLOONS MINI-GAME
   */
  reasons: {
    enabled: true,
    kicker: "Mini-Game • Tap Every Balloon",
    sectionTitle: "5 Reasons I'm Obsessed With You",
    items: [
      {
        label: "1",
        text: "My Favorite Notification 📱♥",
        color: "#ff4d8d",
      },
      {
        label: "2",
        text: "My Sherrr, My Safest Place 🦁✨",
        color: "#ffd166",
      },
      {
        label: "3",
        text: "Best Hugs & 2 AM Comfort Person 🌙",
        color: "#a855f7",
      },
      {
        label: "4",
        text: "Effortlessly Handsome (Always) 🔥",
        color: "#38bdf8",
      },
      {
        label: "5",
        text: "My Forever Favorite Human 💍♥",
        color: "#fb7185",
      },
    ],
    allPoppedMessage: "All 5 popped! Every single one is true ♥",
    nextButtonText: "See Our Memories →",
  },

  /**
   * 7. STAGE 4 — 3D FLIP & SWIPEABLE POLAROID MEMORY DECK
   */
  photos: {
    enabled: true,
    kicker: "Our Moments",
    sectionTitle: "Our Polaroid Vault",
    items: [
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.45 (1).jpeg",
        dateTag: "My Favorite Smile",
        caption: "One look at you and my whole mood resets ♥",
        secretNote:
          "You don’t even realize how effortlessly you make my worst days better, Sherrr.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.45.jpeg",
        dateTag: "Us Against The World",
        caption: "Exactly where I always want to be ✨",
        secretNote:
          "No matter how chaotic life gets, being with you always feels like home.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.46.jpeg",
        dateTag: "Main Character",
        caption: "21 looks dangerously good on you 🔥",
        secretNote:
          "Still can’t get over how lucky I am to call you mine, Harsh.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.47 (1).jpeg",
        dateTag: "Core Memory",
        caption: "Some moments I wish I could pause forever 🌙",
        secretNote:
          "Every little memory with you is my favorite chapter.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.47.jpeg",
        dateTag: "Forever Vibe",
        caption: "Here’s to 21 and a hundred more together ♥",
        secretNote:
          "Thank you for loving me the way you do. Always yours — Yukti.",
      },
    ],
    nextButtonText: "Open Secret Letter →",
  },

  /**
   * 8. STAGE 5 — SEALED LUXURY ENVELOPE (Personal Letter)
   */
  letter: {
    enabled: true,
    envelopeBadge: "PRIVATE LETTER",
    envelopeLabel: "For My Sherrr ♥",
    title: "To My Favorite Human, Harsh",
    paragraphs: [
      "Happy 21st Birthday, Sherrr ♥",
      "I don't say this enough, but having you in my life is genuinely the best thing that has ever happened to me. From our random late-night talks to the way you handle my mood swings and still look at me like I’m your favorite person — you make everything feel lighter, warmer, and so much better.",
      "As you step into 21, I just want you to know how proud I am of the person you are becoming. You deserve every bit of success, peace, and happiness this year brings. Keep being my strong, goofy, slightly dramatic Sherrr — and never forget that no matter what happens, you always have me in your corner, cheering the loudest for you.",
      "Thank you for being my peace, my laughter, and my home. I love you more than words on a screen could ever say.",
    ],
    signOff: "Forever yours, Yukti ♥",
    nextButtonText: "One Last Thing →",
  },

  /**
   * 9. STAGE 6A — FRIENDS & SQUAD WISHES CAROUSEL (Disabled)
   */
  wishes: {
    enabled: false,
    items: [],
  },

  /**
   * 10. STAGE 6B — INSTA-STORY READY FINALE CERTIFICATE CARD
   */
  finale: {
    enabled: true,
    certificateTag: "OFFICIAL BIRTHDAY CERTIFICATE",
    certificateName: "Harsh (Sherrr)",
    hypeTitle: "Birthday Boy • Yukti’s Forever Favorite ♥",
    message:
      "Happy 21st, Sherrr! Wishing you the brightest year ahead — celebrate big today ♥",
    senderSignOff: "Made with all my love, Yukti",
    fireworksButtonText: "Celebrate Again 🎆",
    replayButtonText: "Relive The Surprise ↺",
    studioCredit: {
      show: true,
      text: "Made with ♥ by The Webcode Studio",
      url: "#",
    },
  },
};
