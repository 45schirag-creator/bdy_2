/**
 * ============================================================================
 * CELEBRATION EDITION — INTERACTIVE BIRTHDAY GIFT TEMPLATE CONFIG
 * ============================================================================
 * Customized for Harsh's 21st Birthday — From Yukti ♥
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
    nickname: "",
    ageOrMilestone: "LEVEL 21 UNLOCKED ✨",
    heroTagline:
      "The guy who makes every ordinary day feel like my favorite memory.",
  },

  /**
   * 3. STAGE 1 — LIVE CALENDAR COUNTDOWN & DRAMATIC UNLOCK
   */
  countdown: {
    enabled: true,
    // Temporary unlocked time for editing/previewing; switch back to "2026-12-06T00:00:00+05:30" when ready
    targetDateISO: "2026-12-05T13:00:00+05:30",
    showZeroTimerOnUnlock: true,
    lockedBadge: "JUST FOR YOU ♥",
    lockedTitle: "Almost Midnight...",
    lockedSubtitle: "Counting down every second to your day, Harsh ✨",
    lockedButtonText: "Unlocks at 12:00 AM ⏳",
    unlockedBadge: "IT’S OFFICIALLY YOUR DAY ✨",
    unlockedTitle: "Happy 21st, My Favorite Person ♥",
    unlockedSubtitle:
      "Turn up the volume — Yukti made something special for you.",
    proceedButtonText: "Unlock Your Surprise ♥",
  },

  /**
   * 4. AUDIO SETUP (Spotify-Style Floating Pill + Auto-Starts on Stage 1 Unlock)
   */
  audio: {
    enabled: true,
    trackTitle: "Barsaat",
    artistName: "Birthday Vibe",
    audioUrl: "./assets/Lover.mp3/Barsaat.mp3",
  },

  /**
   * 5. STAGE 2 — INTERACTIVE CAKE & CANDLE WISH MOMENT
   */
  cakeMoment: {
    enabled: true,
    promptText: "Tap To Make A Wish & Blow Candles 🎂",
    afterBlowQuote:
      "Make your biggest wish, Harsh — I’m always right here cheering for you ♥",
    nextButtonText: "Next Surprise →",
  },

  /**
   * 6. STAGE 3 — POP THE BALLOONS MINI-GAME ("REASONS YOU'RE ICONIC")
   */
  reasons: {
    enabled: true,
    kicker: "Mini-Game • Tap Every Balloon",
    sectionTitle: "5 Things I Adore About You",
    items: [
      {
        label: "1",
        text: "My Favorite Notification 📱",
        color: "#ff4d8d",
      },
      {
        label: "2",
        text: "Best Hugs & Safest Place ♥",
        color: "#ffd166",
      },
      {
        label: "3",
        text: "My 2 AM Comfort Person 🌙",
        color: "#a855f7",
      },
      {
        label: "4",
        text: "Effortlessly Handsome ✨",
        color: "#38bdf8",
      },
      {
        label: "5",
        text: "10/10 Main Character Energy 👑",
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
        dateTag: "Favorite Memory",
        caption: "The kind of moment I never want to forget.",
        secretNote:
          "Every time I look at this photo, I remember how happy and at ease you make me feel. Always my favorite.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.45.jpeg",
        dateTag: "Us Against The World",
        caption: "My favorite place is right next to you.",
        secretNote:
          "No matter how busy life gets, being with you feels like hitting pause on everything else.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.46.jpeg",
        dateTag: "Always Smiling",
        caption: "You make even the simplest days feel special.",
        secretNote:
          "Your smile fixes my worst moods in two seconds flat—please never stop smiling like this.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.47 (1).jpeg",
        dateTag: "Core Memory",
        caption: "One of those moments I’d replay a hundred times.",
        secretNote:
          "Still one of my favorite days with you. Here’s to making a thousand more memories just like this one.",
      },
      {
        imageUrl: "./assets/pics/WhatsApp Image 2026-12-05 at 21.49.47.jpeg",
        dateTag: "My Forever Vibe",
        caption: "21 looks so good on you, Harsh.",
        secretNote:
          "So proud of the person you are becoming. I’m always in your corner, today and every day after.",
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
    envelopeLabel: "For Harsh ♥",
    title: "To My Favorite Human",
    paragraphs: [
      "Happy 21st Birthday, Harsh. Turning 21 is a big milestone, and I couldn’t be happier to celebrate it right beside you.",
      "Thank you for being my calm on chaotic days, my biggest source of laughter, and the person who always makes me feel understood and safe. You have no idea how much peace and happiness you bring into my life just by being you.",
      "May this new chapter bring you everything you’ve been working toward, endless reasons to smile, and memories we’ll still be talking about years from now. Have the happiest 21st, love.",
    ],
    signOff: "Always yours, Yukti ♥",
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
    hypeTitle: "Birthday Boy • My Favorite Person of The Year ♥",
    message:
      "Happy 21st, Harsh! Wishing you the brightest year ahead — celebrate big today ♥",
    senderSignOff: "Made with love by Yukti",
    fireworksButtonText: "Fireworks Again 🎆",
    replayButtonText: "Replay Experience ↺",
    studioCredit: {
      show: true,
      text: "Made with ♥ by The Webcode Studio",
      url: "#",
    },
  },
};
