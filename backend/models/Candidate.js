const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true,
  },

  fileType: {
    type: String,
    enum: ["image", "pdf"],
    required: true,
  },

  filePath: {
    type: String,
    required: true,
  },
});

const candidateSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    dob: {
      type: Date,
      required: true,
    },

    residentialAddress: {
      street1: {
        type: String,
        required: true,
      },

      street2: {
        type: String,
        required: true,
      },
    },

    permanentAddress: {
      street1: {
        type: String,
      },

      street2: {
        type: String,
      },
    },

    sameAsResidential: {
      type: Boolean,
      default: false,
    },

    documents: [documentSchema],
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Candidate",
  candidateSchema
);