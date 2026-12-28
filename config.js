/**
 * ============================================================================
 * CELEBRATION EDITION — INTERACTIVE BIRTHDAY GIFT WEBSITE TEMPLATE CONFIG
 * ============================================================================
 */

window.BDAY_CONFIG = {
  /**
   * 1. VISUAL THEME PRESET (Custom Navy Blue & Off-White)
   */
  theme: "navy-ivory",

  /**
   * 2. RECIPIENT DETAILS
   */
  recipient: {
    name: "Mikasa",
    nickname: "(Kanu)",
    ageOrMilestone: "MY FAVORITE PERSON • KANU 💙",
    heroTagline:
      "Navy blue skies, off-white calm, Malang on repeat — and somehow, your favorite cricketer got lucky enough to know you.",
  },

  /**
   * 3. STAGE 1 — LIVE CALENDAR COUNTDOWN & UNLOCK
   */
  countdown: {
    enabled: true,
    targetDateISO: "2026-12-28T00:00:00+05:30",
    showZeroTimerOnUnlock: true,
    lockedBadge: "SOMETHING SPECIAL FOR KANU 🔒",
    lockedTitle: "Hold On, Mikasa...",
    lockedSubtitle: "Something straight from my heart unlocks at midnight.",
    lockedButtonText: "Unlocks at Midnight ⏳",
    unlockedBadge: "NAVY & OFF-WHITE • FOR KANU 💙",
    unlockedTitle: "Happy Birthday, Mikasa (Kanu) 🤍",
    unlockedSubtitle:
      "From your favorite cricketer, Dau — because you mean way more than just a text.",
    proceedButtonText: "Open Your Surprise 💙",
  },

  /**
   * 4. AUDIO SETUP
   * NOTE: Replace audioUrl with "./Asset/Song/Malang.mp3" once you add Malang.mp3
   */
  audio: {
    enabled: true,
    trackTitle: "Saude Bazi (Instrumental)",
    artistName: "From Dau • For Kanu 🤍",
    audioUrl:
      "https://cdn.jsdelivr.net/gh/45schirag-creator/bdy_2@main/Asset/Song/Saude%20Bazi%20-%20Instrumental%20_%20Bgm.mp3",
  },

  /**
   * 5. STAGE 2 — INTERACTIVE BIRTHDAY CAKE CEREMONY
   */
  cakeMoment: {
    enabled: true,
    pennantName: "MIKASA",
    cakeName: "Kanu",
    promptText: "Or Tap To Blow 🎂",
    afterBlowQuote:
      "Wish locked in, Kanu! Since 25th December when I finally told you how I feel, every wish of mine has had your name in it. 💙",
    nextButtonText: "Next Surprise →",
  },

  /**
   * 6. STAGE 3 — POP THE BALLOONS MINI-GAME
   */
  reasons: {
    enabled: true,
    kicker: "Mini-Game • Tap Every Balloon",
    sectionTitle: "5 Reasons You’re More Than Special To Me",
    items: [
      {
        label: "1",
        text: "You’re Literally My Favorite Notification, Kanu 💙",
        color: "#1e3a8a",
      },
      {
        label: "2",
        text: "Me Being Your Favorite Cricketer Still Wins My Heart 🏏✨",
        color: "#2563eb",
      },
      {
        label: "3",
        text: "Malang On Loop Hits Different Thinking Of You 🎶",
        color: "#3b82f6",
      },
      {
        label: "4",
        text: "25 Dec — The Day I Finally Stopped Holding Back 💫",
        color: "#4f6d9a",
      },
      {
        label: "5",
        text: "Navy Blue & Off-White Energy — Calm, Rare & Effortlessly Pretty 🤍",
        color: "#64748b",
      },
    ],
    allPoppedMessage: "All 5 popped! Best innings of my life? Knowing you. 💙",
    nextButtonText: "Read My Letter For You 💌",
  },

  /**
   * 7. STAGE 4 — POLAROID MEMORY DECK (Disabled)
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
   * 8. STAGE 6 — SEALED ENVELOPE (Personal Letter from Dau)
   */
  letter: {
    enabled: true,
    envelopeBadge: "ONLY FOR KANU",
    envelopeLabel: "For Mikasa (Kanu) 💙",
    title: "Happy Birthday, Kanu",
    paragraphs: [
      "Hey Kanu,",
      "Happy Birthday, Mikasa! I wanted to make something in your favorite navy blue and off-white—something that feels a little more like us than a normal birthday text.",
      "On 25th December, I finally stopped keeping everything to myself and told you how I really feel. No matter how nervous I was, it’s still the best thing I’ve done in a long time—because with you, it’s always been way more than just friendship.",
      "Knowing I’m your favorite cricketer honestly feels better than hitting a century in a final. And somehow, your favorite song ‘Malang’ keeps playing in my head every time I think of your smile.",
      "I hope this year brings you everything calm, bright, and beautiful—just like the vibe you bring into my life. I’m always going to be right here cheering for you.",
    ],
    signOff: "Yours always, Dau 💙",
    nextButtonText: "One Last Thing →",
  },

  /**
   * 9. STAGE 7A — WISHES CAROUSEL (Disabled)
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
    certificateTag: "OFFICIAL BIRTHDAY KEEPSAKE",
    certificateName: "Mikasa (Kanu)",
    hypeTitle: "My Favorite Person • 25 Dec & Always 💙",
    message:
      "Play ‘Malang’ loud today, Kanu — your favorite cricketer is always right here cheering for you. 🏏🤍",
    senderSignOff: "Made with ♥ by Dau",
    fireworksButtonText: "Celebrate Again 🎆",
    replayButtonText: "Replay Experience ↺",
    studioCredit: {
      show: false,
      text: "",
      url: "#",
    },
  },
};
