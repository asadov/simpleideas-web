export const STORE = {
  appStore: "https://apps.apple.com/app/almost-in-orbit/id6761993412",
  googlePlay: "https://play.google.com/store/apps/details?id=com.simpleideas.almostinorbit",
};

export type StoreLinks = { appStore?: string; googlePlay?: string };

export const SLEDLINGS_APP_STORE_ID = "6837440171";
export const SLEDLINGS_STORE = {
  appStore: `https://apps.apple.com/app/sledlings-kart-rush/id${SLEDLINGS_APP_STORE_ID}`,
} satisfies StoreLinks;

/* Tuner Pro Studio is on the App Store (iPhone and iPad; there is no Android version). */
export const TUNER_STORE: StoreLinks = {
  appStore: "https://apps.apple.com/app/tuner-pro-studio/id6830564620",
};

/* Tempo is on the App Store (Apple Watch only, watchOS 11 or later; there is no iPhone or Android app). */
export const TEMPO_STORE: StoreLinks = {
  appStore: "https://apps.apple.com/app/tempo-wrist-metronome/id6829817323",
};

export const CONTACT_EMAIL = "salih@simpleideas.net";

export const TRAILER = {
  // The 3.1.1 App Store preview (886×1920 master), encoded for the web at 720×1560.
  src: "/assets/reel-31.mp4",
  poster: "/assets/poster-31.jpg",
  width: 720,
  height: 1560,
  duration: "0:29",
};
