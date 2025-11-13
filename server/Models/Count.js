const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
    value: {
        type: Number,
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
});

Schema.index({});

const CountModel = mongoose.model("Count", Schema);

module.exports = { CountModel };



