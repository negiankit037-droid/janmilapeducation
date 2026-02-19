const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

let students = []; // Temporary data storage

const pageHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Institute Name</title>
    <style>
        body { font-family: sans-serif; margin: 0; background: #f4f4f4; }
        .nav { background: #003366; color: white; padding: 20px; text-align: center; }
        .main { padding: 20px; max-width: 600px; margin: auto; background: white; border-radius: 10px; margin-top: 20px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        input, select, button { width: 100%; padding: 12px; margin: 10px 0; border-radius: 5px; border: 1px solid #ccc; box-sizing: border-box; }
        button { background: #ff9900; color: white; border: none; font-weight: bold; cursor: pointer; }
    </style>
</head>
<body>
    <div class="nav"><h1>COMPUTER INSTITUTE</h1></div>
    <div class="main">
        <h2>Admission Enquiry</h2>
        <form action="/submit" method="POST">
            <input type="text" name="naam" placeholder="Student Name" required>
            <input type="number" name="mobile" placeholder="Mobile Number" required>
            <select name="course">
                <option>DCA</option>
                <option>ADCA</option>
                <option>Tally</option>
            </select>
            <button type="submit">Submit Details</button>
        </form>
    </div>
</body>
</html>
`;

app.get('/', (req, res) => res.send(pageHTML));
app.post('/submit', (req, res) => {
    students.push(req.body);
    res.send("<h1>Details Saved! Hum call karenge.</h1><a href='/'>Wapas Jayein</a>");
});

app.listen(process.env.PORT || 3000);
