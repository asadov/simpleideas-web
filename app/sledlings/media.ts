import type { AppScreen } from "@/components/AppScreens";

/* Captures of the game on a 9:16 phone (stored at 720 × 1280). */
export const RACE_SCREENS: AppScreen[] = [
  {
    src: "/sledlings/screens/cupcake-portrait-bounce.jpg",
    alt: "A fox on a sled races down a pink candy course. Lap 1 of 3, 166 km/h, in 1st place of 6, with a hint: hold the left or right side to steer.",
    caption: "Three laps in the candy world",
  },
  {
    src: "/sledlings/screens/raised-shield.jpg",
    alt: "The fox rider on a wooden sled inside a clear blue snow globe shield, on a snowy slope with pine trees.",
    caption: "A snow globe shield keeps hits off",
  },
  {
    src: "/sledlings/screens/held-hot-cocoa.jpg",
    alt: "The fox rider holds up a mug of hot cocoa while sledding through the snow.",
    caption: "Hot cocoa for a boost",
  },
  {
    src: "/sledlings/screens/thrown-snowball.jpg",
    alt: "A snowball flies low over the snow, trailing a blue streak.",
    caption: "A snowball on its way",
  },
];

export const MENU_SCREENS: AppScreen[] = [
  {
    src: "/sledlings/screens/adventure-portrait.jpg",
    alt: "The Adventure tab of Choose a Course: World 3 · Sunset, a winding road of course stops with medals, three-lap markers and locked stops ahead.",
    caption: "Adventure: a road of stops with medals",
  },
  {
    src: "/sledlings/screens/races-portrait.jpg",
    alt: "The Races tab of Choose a Course: course cards for Pine Loop and Pine Valley (Snow), Cactus Canyon and Cactus Loop (Sand Dunes), Cupcake Creek (Candy Land) and Cupcake Loop (Candy).",
    caption: "Races: pick a course and go",
  },
];

export const SLEDLINGS_GAMEPLAY = {
  src: "/sledlings/cactus-canyon.mp4",
  poster: "/sledlings/cactus-canyon-poster.jpg",
  width: 540,
  height: 960,
};
