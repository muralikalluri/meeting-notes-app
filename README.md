# Meeting Notes Action Item Extractor

A full-stack application that extracts actionable tasks from meeting transcripts.

## Technology Stack

### Backend
- **Language**: Java 17+
- **Framework**: Spring Boot 3.2
- **Build Tool**: Maven

### Frontend
- **Framework**: Angular 17+
- **Style**: CSS (Custom Design)
- **Http Client**: Native Fetch with Proxy configuration

## Prerequisites
- Java 17 or higher
- Node.js (Latest LTS) and NPM
- Maven (optional, wrapper can be used if added, otherwise installed globally)

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/muralikalluri/meeting-notes-app.git
cd meeting-notes-app
```

### 2. Start the Backend Server
The backend runs on port `8080`.

```bash
cd backend
mvn spring-boot:run
```
*Wait for "Started MeetingNotesApplication" log.*

### 3. Start the Frontend Application
The frontend runs on port `4200` and proxies API requests to the backend.

```bash
cd frontend
npm install  # First time only
npm start
```
*Access the application at [http://localhost:4200](http://localhost:4200)*

## Usage
1. Open the app in your browser.
2. Paste a meeting transcript into the text area.
   - *Example*: "Bob to finish the report by Friday. Alice to deploy to prod by Monday."
3. Click **Extract Action Items**.
4. View the table of identified tasks, owners, and deadlines.
