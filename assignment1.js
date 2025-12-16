const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'main.html'));
});

app.post('/calculate-bmi', (req, res) => {
    console.log(req.body);
    const height = parseFloat(req.body.height);
    const weight = parseFloat(req.body.weight);
    const bmi = weight / ((height / 100) * (height / 100));
    const roundedBmi = bmi.toFixed(2);

    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'yellow'
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        color = 'green'
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = 'orange'
    } else {
        category = 'Obese';
        color = 'red'
    }

    if (!height || !weight || height <= 0 || weight <= 0) {
        return res.send(`
        <!DOCTYPE html>
        <html>
        <body style="text-align:center; font-size: 30px">
            <h1 style="color:red;">Invalid input. Please enter positive numbers.</h1>
            <a href="/" style="color: #152a01cc; text-decoration: none;">Go back</a>
        </body>
        </html>
    `);
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>BMI Result</title>
            <style>
                body {
                    text-align: center;
                    font-size: 30px;
                    background-color: #fcfff6;
                    color: #152a01cc;
                }

                .result {
                    color: ${color};
                }  

                a {
                    color: #152a01cc;
                    text-decoration: none;
                }
            </style>
        </head>
        <body>
            <h1>Your BMI is <span class="result">${roundedBmi} (${category})</span></h1>
            <a href="/">Calculate Again</a>
        </body>
        </html>
    `);
})
app.listen(3000);