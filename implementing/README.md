# RESTful API Weather Application

> A browser-based weather app demonstrating all four core HTTP methods — GET, POST, PUT, and DELETE — using real public REST APIs.

---

## Project Overview

This application provides a tabbed interface for interacting with REST APIs directly in the browser. It uses the **OpenWeatherMap API** to fetch live weather data and **JSONPlaceholder API** to simulate saving, updating, and deleting location records. No frameworks or servers required — just HTML, CSS, and vanilla JavaScript.

---

## Technology Stack

| Category | Technology |
|---|---|
| **Structure** | HTML5 |
| **Styling** | CSS3 (inline/embedded) |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Weather Data API** | OpenWeatherMap API |
| **Mock Storage API** | JSONPlaceholder API |
| **HTTP Methods** | GET, POST, PUT, DELETE |

---

## Setup Instructions

### 1. Create your project folder and files

```
weather-app/
├── index.html
└── script.js
```

### 2. Get an OpenWeatherMap API Key

- Sign up at [openweathermap.org](https://openweathermap.org)
- Navigate to your account's **API Keys** section
- Copy your key

### 3. Add your API key to the project

Open `script.js` and replace the placeholder:

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';

### 4. Run the application

Open `index.html` directly in any web browser — no server or build step needed.

Just double-click index.html or drag it into your browser.

---

## Application Structure
weather-app/
├── index.html     # UI structure, tab layout, forms, modal, and embedded CSS
└── script.js      # All API logic — event listeners, fetch calls, display functions

---

## Key Components

### `index.html`
**Purpose:** Provides the full user interface for the application.  
**Contains:**
- Tab navigation bar (GET / POST / PUT & DELETE)
- Weather lookup form (city name input)
- Location saving form (name, country, notes fields)
- Saved locations display area (with Edit and Delete buttons)
- API response info panel (shows status codes and raw response)
- Edit location modal (for PUT requests)

### `script.js`
**Purpose:** Handles all API communication and DOM updates.  
**Contains:**
- Tab switching event listeners
- `getWeather()` — fetches weather data via GET
- `saveLocation()` — posts a new location via POST
- `editLocation()` — opens the modal and sends updates via PUT
- `deleteLocation()` — removes a saved location via DELETE
- Helper functions for rendering location cards and displaying API responses

---

## Pages & Tabs

| Tab | HTTP Method | API Used | Description |
|---|---|---|---|
| **GET** | `GET` | OpenWeatherMap | Look up current weather by city name |
| **POST** | `POST` | JSONPlaceholder | Save a new location record |
| **PUT / DELETE** | `PUT`, `DELETE` | JSONPlaceholder | Edit or remove saved locations |

---

## API Overview

### GET — Fetch Weather Data
- **Endpoint:** `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}`
- **Trigger:** User enters a city name and clicks "Get Weather"
- **Displays:** Temperature, humidity, wind speed, weather condition

### POST — Save a Location
- **Endpoint:** `https://jsonplaceholder.typicode.com/posts`
- **Trigger:** User fills out the location form and clicks "Save Location"
- **Displays:** Confirmation of the saved record with assigned ID

### PUT — Update a Location
- **Endpoint:** `https://jsonplaceholder.typicode.com/posts/{id}`
- **Trigger:** User clicks "Edit" on a location, modifies fields, clicks "Update"
- **Displays:** Updated location data returned from the API

### DELETE — Remove a Location
- **Endpoint:** `https://jsonplaceholder.typicode.com/posts/{id}`
- **Trigger:** User clicks "Delete" on a saved location
- **Displays:** Success confirmation and removal from the UI

---

## Features Implemented

- **Tabbed Interface:** Clean navigation between GET, POST, and PUT/DELETE operations.
- **GET Request:** Fetches and displays live weather data for any city using OpenWeatherMap.
- **POST Request:** Submits a new location object and displays the API response with assigned ID.
- **PUT Request:** Opens an edit modal pre-filled with location data; submits updates and shows the result.
- **DELETE Request:** Removes a location by ID and updates the display accordingly.
- **Response Panel:** Shows raw API response info (status code, returned data) for each operation.
- **Edit Modal:** A pop-up form for editing saved locations before sending a PUT request.
- **No Build Step:** Runs entirely in the browser — open `index.html` and go.

---

## Testing Each Operation

| Operation | Steps |
|---|---|
| **GET** | Go to the GET tab → Enter a city name → Click "Get Weather" |
| **POST** | Go to the POST tab → Fill in location details → Click "Save Location" |
| **PUT** | Go to the PUT/DELETE tab → Click "Edit" on a location → Modify fields → Click "Update" |
| **DELETE** | Go to the PUT/DELETE tab → Click "Delete" on a location → Confirm removal |

---

## Resources

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)
- [MDN — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN — HTTP Request Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
