const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));

function getBmiCategory(bmi) {
    if (bmi < 18.5) {
        return {
            category: 'Underweight',
            message: 'Weight is below the normal range.',
            colorClass: 'underweight',
            color: '#F44336'
        };
    }
    if (bmi < 25){
        return {
            category: 'Normal',
            message: 'Weight is within the normal range.',
            colorClass: 'normal',
            color: '#4CAF50'
        };
    }
    if (bmi < 30){
        return{
            category: 'Overweight',
            message: 'Weight is above the normal range.',
            colorClass: 'overweight',
            color: '#FF9800'
        };
    }
    return {
            category: 'Obese',
            message: 'Weight is significantly above the normal range.',
            colorClass: 'obese',
            color: '#F44336'
        };
}

function renderPage({weight='', height='', error='', result=null}){
    const errorHtml=error
    ? `<div class="alert error">${error}</div>`
    : '';
    const resultHtml = result
        ? `<div class="result ${result.colorClass}">
        <h2>BMI: ${result.bmi.toFixed(1)}</h2>
        <p class="category">Category: <strong>${result.category}</strong></p>
        <p class="desc">${result.message}</p>
    </div>`
        : '';
    
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="card">
            <h1>BMI Calculator</h1>
            <p class="subtitle">Enter your weight and height to calculate your BMI.</p>
            ${errorHtml}
            <form action="/calculate-bmi" method="POST" class="bmi-form">
                <label for="weight">Weight(kg)</label>
                <input
                    type="number" 
                    id="weight" 
                    name="weight"
                    step="any" 
                    value="${weight}"
                    placeholder="Enter your weight in kg" 
                    required
                >
                <label for="height">Height(m)</label>
                <input 
                    type="number" 
                    id="height" 
                    name="height"
                    step="any" 
                    value="${height}"
                    placeholder="Enter your height in meters" 
                    required
                >
                <button type="submit">Calculate BMI</button>
            </form>
            ${resultHtml}
        </div>
    </body>
    </html>`;
}
app.get('/', (req, res) => {
    res.send(renderPage({}));
});
app.post('/calculate-bmi', (req, res) => {
    const rawWeight = String(req.body.weight ?? '').trim().replace(',', '.');
    const rawHeight = String(req.body.height ?? '').trim().replace(',', '.');
    const weight = Number(rawWeight);
    const height = Number(rawHeight);

    if(!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0){
        return res.status(400).send(
            renderPage({
                weight: req.body.weight ?? '',
                height: req.body.height ?? '',
                error: 'Please enter valid positive numbers for weight and height.'
            })
        );
    }
    const bmi = weight / (height * height);
    const info = getBmiCategory(bmi);
    res.send(renderPage({
        weight: req.body.weight,
        height: req.body.height,
        result: {
            bmi,
            ...info
        }
    }));
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:3000`);
});