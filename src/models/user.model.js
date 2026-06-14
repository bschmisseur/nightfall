const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        _id: { type: String },  // e.g. "US", "GB", "DE"
        name: {type: String, required: true, trim: true},
        email: {type: String, required: true, trim: true},
    },
    { timestamps: true,
        toJSON: {
            transform(doc, ret) {
                ret.id = ret._id;
                delete ret._id
                delete ret.__v
            }
        }
     }
);

module.exports = mongoose.model('User', userSchema)
