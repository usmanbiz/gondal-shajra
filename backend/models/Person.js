const mongoose = require('mongoose');

const personSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    date_of_birth: { type: Date },
    photo_url: { type: String },
    notes: { type: String },
    father_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Person', default: null },
    mother_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Person', default: null },
    spouses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Person' }],
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    updated_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Person', personSchema);
