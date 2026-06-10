# Student Profile Dashboard

A beginner React assignment that displays student profiles and allows users to interact with each profile.

## React Concepts Used

- **Components:** `App`, `StudentCard`, `SkillBadge`, and `Counter` divide the interface into reusable pieces.
- **Props:** `App` passes each student's information to `StudentCard`, which passes each skill to `SkillBadge`.
- **State:** `useState` manages the score, bio visibility, and favorite status.
- **Conditional rendering:** Student bios, favorite messages, button labels, and skill levels change based on conditions.
- **List rendering:** `.map()` renders the student cards and skill badges.

## Features

- Displays three student profile cards
- Shows skill badges and skill levels
- Shows and hides each student's bio
- Marks and removes favorite students
- Includes a score counter that cannot go below zero

## Live Demo

https://valmero-react-assignment.netlify.app

## Run Locally

```bash
npm install
npm run dev
```
