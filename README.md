# 🏀 CTX.PRO | Championship Trading Exchange

**The world's first real-time stock market for professional athletes.**

CTX represents the intersection of **Sports Analytics** and **High-Frequency Trading**. It is a full-stack financial exchange simulator where users can buy and sell shares of NBA players. Share prices fluctuate in real-time based on a simulated market engine that reacts to performance data, volatility, and trading volume.

![CTX Interface](frontend/assets/lebron.png)

---

## 🚀 Key Features

### 📉 Live Market Engine
* **Real-Time Simulation:** Prices fluctuate every second based on a custom volatility algorithm (`ml/real_market.py`).
* **Live Indicators:** Visual cues (Green/Red) indicate instant profit/loss percentages.
* **High-Frequency Updates:** The frontend refreshes data every 2 seconds to mimic a live trading terminal.

### 📰 Algo-Generated Intelligence
* **Infinite News Feed:** A smart script generates unique news headlines ("Market Leader", "Injury Report", "Volatility Alert") based on live price movements.
* **Dynamic Storytelling:** News isn't static; it evolves as player values rise and fall.

### 💼 Portfolio Management
* **Simulated Wallet:** Users start with **$10,000** in virtual capital.
* **Order Execution:** Instant Buy/Sell execution with immediate portfolio updates.
* **Roster Tracking:** View total net worth, asset quantity, and unrealized gains in real-time.

### 🎨 "Red Zone" Aesthetic
* **Tournament UI:** A high-contrast, aggressive design system using "Championship Red" (`#FF003C`) and Matte Black.
* **Interactive Elements:** Skewed buttons, jagged card edges, and CSS-based market tickers.
* **Responsive Design:** Fully fluid layout that works on all screen sizes.

---

## 🛠️ Tech Stack

### **Frontend**
* **HTML5 & CSS3:** Custom "Red Zone" design system (No external UI frameworks like Bootstrap).
* **Tailwind CSS:** Used for layout utilities and rapid styling.
* **Vanilla JavaScript (ES6+):** Handles all client-side logic, API calls, and market simulation.

### **Backend**
* **Java (JDK 21):** Core server logic.
* **Spark Java:** Lightweight web framework for REST API handling.
* **Maven:** Dependency management and build automation.

### **Data Engine**
* **Python:** Runs the market simulation logic.
* **Pandas:** Used for data structuring and initial stat processing.

---

## ⚡ How to Run Locally

### Prerequisites
* Java Development Kit (JDK) 17 or higher
* Maven
* Python 3.x

### Step 1: Start the Backend
Navigate to the root directory and run the Java server:
```bash
mvn clean compile exec:java