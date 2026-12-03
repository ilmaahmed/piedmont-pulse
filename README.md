# Piedmont Pulse

**A mobile festival guide that helps guests find what they need, get there, and stay on top of the schedule.**

Built for the **AIS GSU × Microsoft Case Competition, Data Dive: Digital Innovation track** (October 2026). The case is hypothetical: Piedmont Live, an Atlanta-area festival company, runs a three-day music and food festival with three stages and five gates, and wants a digital product that solves a real guest problem.

📄 [Presentation slides (PDF)](docs/Piedmont-Pulse-presentation.pdf)

## Team

Cameron Hamler · Advika Kamath · Wy'Kia Dawson · Ilma Ahmed

## The problem

Getting around the festival is too hard, and the evidence in the case data points to it clearly:

- **Info booths can't keep up.** Navigation and "where is…" questions (food, water, restrooms) made up most of the 600 questions logged at the three booths. Staff couldn't answer about 22% of them.
- **Accessibility is the weakest spot.** Staff couldn't answer about 70% of accessibility questions, and guests with accessibility needs rated accessibility 1.94 out of 5.
- **Guests search for amenities in their own words.** "Bathrooms" (1,627 searches) far outpaced "restrooms" (687), and "set times" and "map" were the top searches overall.
- **The existing map falls short.** It's a static image with no "you are here," no accessible routes, and it's hard to read at night.

## The solution

One mobile web page that helps guests navigate, explore, and stay informed:

- **Find what you need.** Search restrooms, water, food, stages, gates, first aid, charging, ATMs, and more. The search understands everyday words like "bathroom," "charger," or "exit."
- **Navigate efficiently.** An interactive site map shows the walking route, distance, and time to any destination, ranked nearest first. An **Accessibility Route** toggle keeps routes to paved, step-free paths.
- **Schedule information.** A daily show schedule filters by day and stage, lets you save favorites, and suggests when to leave based on your walk.
- **Notifications.** Show-time changes and food menu updates appear in the app.
- **Works with weak signal.** The page loads without web fonts or outside requests, and guests can save the map for offline use. This matters because cell service near the Main Stage drops during headliners.

## Measuring success

After launch, Piedmont Live would track:

- **Website usage:** how many guests use Piedmont Pulse
- **Most-used filters:** which features guests rely on most
- **Guest experience:** overall satisfaction on a 1–5 star scale

## Running it

It's a single static page, so there's no build step. Open `index.html` in a browser, or host the folder on GitHub Pages. Offline saving needs HTTPS, which GitHub Pages provides.

All performers, showtimes, wait estimates, and guest contacts in the demo are fictional sample data. The operations controls are demo-only and store changes in your browser.
