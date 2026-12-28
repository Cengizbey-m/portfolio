import type { StaticImageData } from "next/image";
import bloomBoard from "@/public/images/bloom/board.webp";
import bloomCalendar from "@/public/images/bloom/calendar.webp";
import bloomCareer from "@/public/images/bloom/career.webp";
import bloomHome from "@/public/images/bloom/home.webp";
import bloomSheet from "@/public/images/bloom/cheat-sheet.webp";
import citedAsk from "@/public/images/cited/ask.webp";
import citedChecked from "@/public/images/cited/checked.webp";
import citedSentBack from "@/public/images/cited/sent-back.webp";
import clearMatter from "@/public/images/clear-to-act/matter.webp";
import clearMatters from "@/public/images/clear-to-act/matters.webp";
import clearNew from "@/public/images/clear-to-act/new-matter.webp";
import featherLanding from "@/public/images/feather/landing.webp";
import featherMarket from "@/public/images/feather/market.webp";
import featherNews from "@/public/images/feather/news.webp";
import featherPortfolio from "@/public/images/feather/portfolio.webp";
import formallyBuilder from "@/public/images/formally/program-builder.webp";
import formallyHome from "@/public/images/formally/home.webp";
import formallyNutrition from "@/public/images/formally/nutrition.webp";
import formallyWorkout from "@/public/images/formally/workout.webp";
import landlordFloor from "@/public/images/landlord/floor.webp";
import landlordKiosk from "@/public/images/landlord/kiosk.webp";
import landlordReceipt from "@/public/images/landlord/receipt.webp";
import landlordStart from "@/public/images/landlord/start.webp";
import pathetiqueFront from "@/public/images/le-pathetique/front-page.webp";
import pathetiqueRecipes from "@/public/images/le-pathetique/recipes.webp";
import pathetiqueVerdict from "@/public/images/le-pathetique/verdict.webp";
import puffyCakes from "@/public/images/puffy/cakes.webp";
import puffyCareer from "@/public/images/puffy/career.webp";
import puffyHome from "@/public/images/puffy/home.webp";
import tripmanBooking from "@/public/images/tripman/booking.webp";
import tripmanBrands from "@/public/images/tripman/brands.webp";
import tripmanHome from "@/public/images/tripman/home.webp";
import tripmanStore from "@/public/images/tripman/store.webp";
import siteDay from "@/public/images/this-site/site-1.webp";
import siteShelf from "@/public/images/this-site/site-2.webp";
import siteArcade from "@/public/images/this-site/site-3.webp";

export type Shot = { src: StaticImageData; alt: string };

const shot = (src: StaticImageData, alt: string): Shot => ({ src, alt });

/** Pictures of the real thing. The first one is the big one, the next two stand below it on the back of the box. */
export const shots: Record<string, Shot[]> = {
  thetripman: [
    shot(tripmanHome, "The start page of thetripman.com: the driver leaning on his car, and buttons to book a ride or to work with him."),
    shot(tripmanBooking, "The booking page: a calendar, a time zone and the times that are still free."),
    shot(tripmanStore, "The store page with a form to hear about the first drop."),
    shot(tripmanBrands, "The page for brands, with 108M views on the top ride."),
  ],
  "capstone-ai-finance": [
    shot(featherMarket, "The market page of Feather: index prices, sectors, and a heatmap of the largest companies in red and green."),
    shot(featherLanding, "The landing page of Feather with a price chart and a button to look around as a guest."),
    shot(featherPortfolio, "A what-if portfolio of three shares with its value and how it is split."),
    shot(featherNews, "News about companies, sorted by how positive or negative they are."),
  ],
  cited: [
    shot(citedAsk, "Cited: a field for a question about Canadian law, and below it a draft on a yellow legal pad next to the act."),
    shot(citedChecked, "A draft stamped Checked. Its numbers and quotes are marked, and the same words are marked in the act beside it."),
    shot(citedSentBack, "The same draft with 30 days changed to 45. The stamp now says Sent back, because 45 is nowhere in the cited text."),
  ],
  landlord: [
    shot(landlordFloor, "The counter of LANdlord as a motel at night: twenty PCs as windows, lit when somebody plays, with the time that is left."),
    shot(landlordKiosk, "The screen of one PC: 59 minutes and 56 seconds left, in very large numbers."),
    shot(landlordReceipt, "A receipt for fifteen minutes on PC 1: two dollars, plus tax."),
    shot(landlordStart, "The dialog that starts a PC, with a name, a time, and the highest price it can come to."),
  ],
  "clear-to-act": [
    shot(clearMatter, "What the search found for a new matter: two findings marked Stop and two to look into, each explained in one sentence."),
    shot(clearMatters, "The list of all matters. The newest three are proposed, and two of them still have questions to answer."),
    shot(clearNew, "The form for a new matter: our client and the company that owns it, and the other side."),
  ],
  bloom: [
    shot(bloomHome, "The home page of Bloom in the morning: the tasks of the day, the schedule, habits and a mood."),
    shot(bloomCalendar, "A week in the calendar, with tasks and events side by side."),
    shot(bloomBoard, "A board for a trip to Nova Scotia with photos, sticky notes and a budget."),
    shot(bloomSheet, "Notes on statistics, and beside them the same notes set as a cheat sheet that fits on one page."),
    shot(bloomCareer, "A list of job applications with their state and the next steps."),
  ],
  puffy: [
    shot(puffyHome, "The start page of puuffy.ca: Pastry and ice cream, now open on Spadina, with a sign that says open until 11."),
    shot(puffyCakes, "A page with photos of plated desserts and cakes."),
    shot(puffyCareer, "The career of the pastry chef, year by year."),
  ],
  "le-pathetique": [
    shot(pathetiqueVerdict, "A review of a bowl of instant noodles, laid out like a newspaper: a bowl of beige resignation, two out of five."),
    shot(pathetiqueFront, "The front page of Le Pathétique, where you choose a critic and hand in a photo."),
    shot(pathetiqueRecipes, "Three recipes to make up for it: broke, decent and fancy."),
  ],
  "formally-prototype": [
    shot(formallyHome, "The dashboard of the first Formally: workouts, a streak, calories and recommended programs."),
    shot(formallyNutrition, "The page for meals, with calories and protein for the day."),
    shot(formallyWorkout, "A running workout with a timer and a list of exercises."),
    shot(formallyBuilder, "The form that builds a training program."),
  ],
  "this-site": [
    shot(siteDay, "The title screen by night: my name, a menu, the skyline of Toronto with a streetcar, and an ink portrait in front of the moon."),
    shot(siteShelf, "The shelf at noon. Ten boxes stand on it, the one of Cited faces you, and its back lies open below."),
    shot(siteArcade, "Cache Match in the arcade: a blue handheld with twelve cards, five pairs of covers found."),
  ],
};
