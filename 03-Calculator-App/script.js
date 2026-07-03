* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}

body {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #e9eef5, #f7f9fc);
}

/* Calculator container */
.calculator {
    width: 350px;
    padding: 22px;
    border-radius: 28px;
    background: #ffffff;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
}

/* Display */
.display {
    width: 100%;
    height: 90px;
    border: none;
    outline: none;
    border-radius: 18px;
    margin-bottom: 18px;
    padding: 18px;
    font-size: 38px;
    text-align: right;
    color: #222;
    background: #f1f4f9;
    box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* Grid */
.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

/* Buttons */
button {
    height: 68px;
    border: none;
    border-radius: 18px;
    font-size: 20px;
    cursor: pointer;
    background: #f7f9fc;
    color: #333;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
    transition: all 0.15s ease;
}

/* Hover */
button:hover {
    background: #eef2f8;
    transform: translateY(-2px);
}

/* Click */
button:active {
    transform: scale(0.95);
}

/* Operators */
button:nth-child(4n) {
    background: #e3f0ff;
    color: #1a73e8;
    font-weight: 600;
}

/* Top row (C, ⌫, %) */
button:nth-child(-n+4) {
    background: #ffecec;
    color: #ff3b30;
}

/* Equal button */
button:last-child {
    background: #1a73e8;
    color: white;
    font-weight: 600;
    box-shadow: 0 10px 20px rgba(26, 115, 232, 0.25);
}
