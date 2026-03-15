<div align="center">

# 🌦️ WeatherNow

### A clean, minimal weather app that delivers real-time weather data for any city in the world.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

### 🌐 [Live Demo](https://weather-app-zeta-two-94.vercel.app/)

</div>

---

## 📸 Preview

> _Search any city and get instant weather data with a sleek dark UI_

---

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Displays temperature, feels like, and weather condition
- 💧 Humidity, wind speed, and visibility details
- 🌤️ Dynamic weather icons based on current conditions
- ⌨️ Press **Enter** to search instantly
- ⚠️ Error handling for invalid city names
- 📱 Fully responsive — works on mobile and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling + Glassmorphism UI |
| JavaScript (Vanilla) | Logic + API calls |
| [OpenWeatherMap API](https://openweathermap.org/api) | Live weather data |
| [Vercel](https://vercel.com) | Deployment |

---

## 🚀 Getting Started

Want to run this locally? Follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/Suhaan02/weather-app.git
cd weather-app
```

### 2. Get a free API key
- Go to [openweathermap.org](https://openweathermap.org/api)
- Sign up for a free account
- Copy your API key from the dashboard

### 3. Add your API key
Open `script.js` and replace:
```javascript
const apiKey = "YOUR_API_KEY_HERE";
```
with your actual key.

### 4. Open the app
Simply open `index2.html` in your browser — no server needed!

---

## 📂 Project Structure
```
weather-app/
├── index2.html      # Main HTML file
├── style.css        # Styling + glassmorphism design
├── script.js        # API calls + DOM manipulation
├── vercel.json      # Vercel deployment config
└── README.md        # Project documentation
```

---

## 🌍 API Reference

This app uses the **OpenWeatherMap Current Weather API**:
```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric
```

| Parameter | Description |
|---|---|
| `q` | City name |
| `appid` | Your API key |
| `units=metric` | Returns temperature in °C |

---

## 🔮 Future Improvements

- [ ] 5-day weather forecast
- [ ] Auto-detect user location
- [ ] Dynamic background based on weather
- [ ] Search history
- [ ] Dark/Light mode toggle

---

## 👨‍💻 Author

**Suhaan**
- GitHub: [@Suhaan02](https://github.com/Suhaan02)

---

<div align="center">
⭐ If you found this project useful, consider giving it a star!
</div>