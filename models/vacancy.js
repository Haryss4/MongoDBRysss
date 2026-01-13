const mongose = require('mongoose');

const VacancySchema = new mongose.Schema({
    title: String,
    description: String,
    company: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongose.model('Vacancy', VacancySchema);