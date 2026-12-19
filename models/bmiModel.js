function normalizeNumber(value) {
    if (value === undefined || value === null) return NaN;
    const normalized = String(value).trim().replace(',', '.');
    if (normalized === '') return NaN;
    return Number(normalized);
}

function getBmiCategory(bmi) {
    if (bmi < 18.5) {
        return {
            category: 'Underweight',
            message: 'Weight is below the normal range.',
            colorClass: 'underweight',
            color: '#F44336'
        };
    }
    if (bmi < 25) {
        return {
            category: 'Normal',
            message: 'Weight is within the normal range.',
            colorClass: 'normal',
            color: '#4CAF50'
        };
    }
    if (bmi < 30) {
        return {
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

function calculateBmi(rawWeight, rawHeight) {
    const weight = normalizeNumber(rawWeight);
    const height = normalizeNumber(rawHeight);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return { error: 'Please enter valid positive numbers for weight and height.' };
    }

    const rawBmi = weight / (height * height);
    const info = getBmiCategory(rawBmi);

    return {
        data: {
            bmi: Number(rawBmi.toFixed(2)),
            category: info.category,
            message: info.message,
            colorClass: info.colorClass,
            color: info.color
        }
    };
}

module.exports = { calculateBmi };