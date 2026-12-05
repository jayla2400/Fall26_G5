# Project 5 - AI Development Prompt

Name: Jayla Menefee
Group: 5
Course: CSCI 4221 - Software Engineering
Application: Study Habit Tracker
Assigned Feature: Logging Study Sessions

## Section 1: Application Description

The Study Habit Tracker is a mobile application designed
to help college students organize their study habits,
record study sessions, create academic goals, and
monitor their progress.

The application should run on Android and iOS using
React Native Expo.

## Section 2: Product Vision Statement

Our vision is to provide college students with an
easy-to-use application that encourages consistent
study habits, improves time management, and helps
students achieve their academic goals.

The application should make recording study activities
and monitoring academic progress simple and convenient.

## Section 3: Project 2 Prototypes

The team's prototype features include:

### Kamani Mccalla - Goal Setting

- Home Screen
- Create Goal Screen
- Goal Progress Screen

### Jayla Menefee - Logging Study Sessions

- Main Dashboard
- Log Study Session Screen
- Study History Screen

### Kye'Marrion Thomas - Show Progress Toward Goals

- Goal Progress Interface
- Study Progress Visualization

My application should follow my original Project 2
prototype images and use the Albany State University
royal blue, gold, and white color scheme.

### Original Prototype Images

The following original prototype images are included
in the StudyHabitTracker/assets/prototypes folder.

- main dashboard.png
- log_study_session.png
- study_history.png

![Main Dashboard](StudyHabitTracker/assets/prototypes/main%20dashboard.png)

![Log Study Session](StudyHabitTracker/assets/prototypes/log_study_session.png)

![Study History](StudyHabitTracker/assets/prototypes/study_history.png)

## Section 4: Project 3 Requirements

### Team Features

1. Creating and managing study goals.
2. Logging study sessions.
3. Showing progress toward study goals.

### Persona

The primary user is a college student who wants to
improve time management, maintain consistent study
habits, and achieve academic success.

### Scenarios

Scenario 1:
A student creates a study goal for an upcoming exam.

Scenario 2:
A student completes a study session and records the
course name, date, duration, and optional notes.

Scenario 3:
A student reviews their study history and checks
their progress toward an academic goal.

### User Stories

- As a student, I want to create study goals so that
  I can organize my academic responsibilities.

- As a student, I want to record my study sessions
  so that I can track how much time I spend studying.

- As a student, I want to view my study history so
  that I can review my previous study activities.

- As a student, I want to monitor my progress so
  that I can determine whether I am meeting my goals.

## Section 5: Project 4 Architecture Design

The proposed Study Habit Tracker architecture uses
a cloud-based application with Docker containers
and a shared relational database.

### Major Components

- Goal Setting Component
- Logging Study Sessions Component
- Progress Tracking Component
- Mobile User Interface
- Backend Application Service
- Shared Database

### Logging Study Sessions Component

The component should allow students to enter,
validate, save, and retrieve study session information.

The proposed backend uses Node.js and Express.js.

### Proposed Database Table: study_sessions

| Field | Data Type |
|---|---|
| session_id | INTEGER - Primary Key |
| student_id | INTEGER - Foreign Key |
| goal_id | INTEGER - Optional Foreign Key |
| course_name | VARCHAR(100) |
| study_date | DATE |
| duration_minutes | INTEGER |
| notes | TEXT |
| created_at | TIMESTAMP |

For the Project 5 mobile prototype, local storage
may be used to demonstrate functionality without
requiring a deployed cloud database.

## AI Code Generation Instructions

Generate a functional React Native Expo mobile
application for my assigned Logging Study Sessions
feature.

The application must:

1. Follow my original Project 2 prototype designs.
2. Use Albany State University royal blue, gold,
   and white colors.
3. Display a welcoming main dashboard.
4. Include a working Log Study Session button.
5. Include a working Study History button.
6. Allow students to enter a course name, study date,
   study duration, and optional notes.
7. Validate required fields before saving.
8. Save study sessions using AsyncStorage.
9. Display saved sessions in the study history.
10. Calculate total recorded study time.
11. Allow navigation between application screens.
12. Run locally using React Native Expo.
13. Use TypeScript and the src/app/index.tsx file.
14. Support Android and iOS devices.
15. Include the original Project 2 prototype images.
16. Display study progress on the main dashboard.

Provide the necessary code, dependencies, installation
commands, and instructions for running the application.

Keep the interface modern, accessible, and easy to use.