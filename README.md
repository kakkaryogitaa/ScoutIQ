# ScoutIQ — Athlete Discovery App

**Author:** Yogita Kakkar

ScoutIQ is a React Native mobile application built using Expo and TypeScript. It is designed for sports scouts to discover athletes, evaluate their performance, and manage a shortlist for upcoming trials.

---

## Features

### Athlete Discovery Feed

Scrollable list of athletes using FlatList
 Each card displays name, sport, position, age, and readiness score
 Filter athletes by sport (Football, Basketball, Cricket)
 Real-time search with debounce (300ms)
 Displays result count
 Proper empty state handling

---

### Athlete Profile Screen

 Detailed athlete information
 Custom-built readiness score progress bar
 Performance stats (speed, stamina, accuracy, etc.)
 Add to shortlist / remove from shortlist
 Updates reflect instantly across screens

---

### Shortlist Screen

 Displays shortlisted athletes
 Data persists using AsyncStorage (survives app restart)
 Remove athletes from shortlist
  Shows total count, average score, and top score
 Clean empty state

---

### Search & Filtering

 Search athletes by name
 Debounced input (300ms)
 Filter athletes by sport using chips

---

### Navigation

 Bottom tab navigation (Discover, Shortlist)
 Stack navigation inside Discover (Feed → Profile)
  Consistent headers and layout

---

##  Tech Stack

 React Native
 Expo
 TypeScript
 React Navigation
 AsyncStorage

---

##  How to Run Locally

bash
git clone https://github.com/kakkaryogitaa/ScoutIQ
cd ScoutIQ
npm install
npx expo start
```

Then:

 Scan QR using Expo Go
 OR press `a` for Android emulator

---

## Key Decisions

### State Management

I used the Context API for managing shortlist state because it is shared across multiple screens (Discover, Profile, and Shortlist). This keeps the implementation simple and avoids prop drilling without introducing additional libraries.

---

### Shortlist Removal

I used a remove button instead of swipe-to-delete. Since the assignment allows either approach, I chose the option that is more stable and easier to validate within the given time.

---

### Data Handling

All data is stored locally using a mock dataset, as required. No backend or cloud services were used.

---

##  What I Prioritized

Completing all required features end-to-end
 Ensuring shortlist persistence works correctly
 Keeping the code clean and structured
 Building reusable components
 Avoiding broken states and UI issues

---

##  Intentional Tradeoffs

 Did not implement swipe-to-delete (used remove button instead)
 Limited animations and advanced UI effects
 Kept stat visualization simple
 Focused more on functionality than heavy design

---

##  What I Would Improve With More Time

Add swipe-to-delete interaction
 Improve UI with animations and better transitions
 Add unit tests for shortlist and persistence logic
 Enhance stat visualization (charts/graphs)

---

##  AI Usage

I used AI tools (ChatGPT) for planning, structuring, and debugging the project.
All implementation decisions and final code were reviewed and adapted manually.

---

##  Final Note

I focused on building a stable and complete solution within the given time.
All core user flows are functional, and the app maintains a clean and readable structure.
