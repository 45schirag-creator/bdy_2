/**
 * ============================================================================
 * CELEBRATION EDITION — INTERACTIVE BIRTHDAY GIFT WEBSITE TEMPLATE CONFIG
 * ============================================================================
 */

window.BDAY_CONFIG = {
  /**
   * 1. VISUAL THEME PRESET
   */
  theme: "sunset-peach",

  /**
   * 2. RECIPIENT DETAILS
   */
  recipient: {
    name: "Tanisha",
    nickname: "",
    ageOrMilestone: "LEVEL 17 UNLOCKED ✨",
    heroTagline:
      "To an amazing friend who brings the best laughs, good vibes, and unforgettable memories everywhere.",
  },

  /**
   * 3. STAGE 1 — LIVE CALENDAR COUNTDOWN & UNLOCK
   */
  countdown: {
    enabled: true,
    targetDateISO: "2026-12-20T00:00:00+05:30",
    showZeroTimerOnUnlock: true,
    lockedBadge: "BIRTHDAY SURPRISE 🔒",
    lockedTitle: "Hold On, Tanisha...",
    lockedSubtitle: "Something fun unlocks the second the clock hits zero.",
    lockedButtonText: "Unlocks at Midnight ⏳",
    unlockedBadge: "IT’S 20 DECEMBER 2026 ✨",
    unlockedTitle: "Happy 17th Birthday, Tanisha! 🎉",
    unlockedSubtitle:
      "Your friend Chirag put together a little birthday surprise just for you.",
    proceedButtonText: "Open Your Surprise 🎉",
  },

  /**
   * 4. AUDIO SETUP (Spotify-Style Floating Pill + Slows on Cake Slide)
   */
  audio: {
    enabled: true,
    trackTitle: "Saude Bazi (Instrumental)",
    artistName: "Chirag's Mix",
    audioUrl: "https://cdn.jsdelivr.net/gh/45schirag-creator/bdy_2@main/Asset/Song/Saude%20Bazi%20-%20Instrumental%20_%20Bgm.mp3",
  },

  /**
   * 5. STAGE 2 — INTERACTIVE CAKE & CANDLE BLOW-OUT MOMENT
   */
  cakeMoment: {
    enabled: true,
    promptText: "Or Tap To Blow 🎂",
    afterBlowQuote:
      "Wish locked in! Happy 17th, Tanisha — may this year bring you endless laughs, good vibes, and everything you’ve been hoping for! ✨",
    nextButtonText: "Next Surprise →",
  },

  /**
   * 6. STAGE 3 — POP THE BALLOONS MINI-GAME
   */
  reasons: {
    enabled: true,
    kicker: "Mini-Game • Tap Every Balloon",
    sectionTitle: "5 Reasons You’re An Awesome Friend",
    items: [
      {
        label: "1",
        text: "Always Brings The Best Vibes ✨",
        color: "#ff4d8d",
      },
      {
        label: "2",
        text: "Best Laughs & Random Jokes 😂",
        color: "#ffd166",
      },
      {
        label: "3",
        text: "Super Fun To Hang Out With 🎉",
        color: "#a855f7",
      },
      {
        label: "4",
        text: "Always There When It Counts 🙌",
        color: "#38bdf8",
      },
      {
        label: "5",
        text: "Officially 17 & Unstoppable 🚀",
        color: "#fb7185",
      },
    ],
    allPoppedMessage: "All 5 popped! Best friend energy confirmed. 🔥",
    nextButtonText: "Read Your Birthday Note →",
  },

  /**
   * 7. STAGE 4 — POLAROID MEMORY DECK (Disabled as requested)
   */
  photos: {
    enabled: false,
    kicker: "",
    sectionTitle: "",
    items: [],
    nextButtonText: "",
  },

  /**
   * 7B. STAGE 5 — SPECIAL MOMENT VIDEO (Disabled)
   */
  specialMoment: {
    enabled: false,
    badge: "",
    title: "",
    subtitle: "",
    videoUrl: "",
    nextButtonText: "",
  },

  /**
   * 8. STAGE 6 — SEALED ENVELOPE (Friendly Birthday Letter)
   */
  letter: {
    enabled: true,
    envelopeBadge: "BIRTHDAY NOTE",
    envelopeLabel: "For Tanisha",
    title: "Happy 17th Birthday, Tanisha!",
    paragraphs: [
      "Hey Tanisha,",
      "Happy 17th Birthday! Wanted to do something a little more fun than a regular birthday text, so here’s a mini surprise just for you.",
      "Thank you for being such a great friend—from all the random laughs and fun conversations to just making ordinary days way better.",
      "Hope 17 brings you tons of happiness, awesome memories, and everything you’ve been wishing for. Have the best day ever!",
    ],
    signOff: "Your friend, Chirag ✨",
    nextButtonText: "One Last Thing →",
  },

  /**
   * 9. STAGE 7A — WISHES CAROUSEL (Disabled so finale focuses on Chirag's gift)
   */
  wishes: {
    enabled: false,
    items: [],
  },

  /**
   * 10. STAGE 7B — INSTA-STORY READY FINALE CERTIFICATE CARD
   */
  finale: {
    enabled: true,
    certificateTag: "OFFICIAL 17TH BIRTHDAY CERTIFICATE",
    certificateName: "Tanisha",
    hypeTitle: "17 & Thriving • Best Friend Vibes Only 🎉",
    message:
      "Screenshot this for your story and have the best 17th birthday ever! 🎂✨",
    senderSignOff: "From your friend, Chirag",
    fireworksButtonText: "Celebrate Again 🎆",
    replayButtonText: "Replay Experience ↺",
    studioCredit: {
      show: false,
      text: "",
      url: "#",
    },
  },
};
