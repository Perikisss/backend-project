const fs = require('node:fs/promises');
const path = require('node:path');
const { calculateBmi } = require('../models/bmiModel');

const HTML_PATH = path.join(__dirname, '..', 'public', 'index.html');

async function getHomePage(req, res, next) {
    try {
        const html = await fs.readFile(HTML_PATH, 'utf8');
        res.status(200).type('html').send(html);
    } catch (err) {
        next(err);
    }
}

function postCalculateBmi(req, res) {
    const { weight, height } = req.body || {};
    const outcome = calculateBmi(weight, height);

    if (outcome.error) {
        return res.status(400).json({ error: outcome.error });
    }

    return res.status(200).json(outcome.data);
}

module.exports = { getHomePage, postCalculateBmi };