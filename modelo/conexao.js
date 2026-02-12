const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/livraria');

module.exports = mongoose;
