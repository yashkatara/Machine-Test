const fs = require("fs");
const path = require("path");
const Candidate = require("../models/Candidate");

const calculateAge = (dob) => {

  const today = new Date();

  const birthDate = new Date(dob);

  let age =
    today.getFullYear() -
    birthDate.getFullYear();

  const month =
    today.getMonth() -
    birthDate.getMonth();

  if (
    month < 0 ||
    (month === 0 &&
      today.getDate() <
        birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

const submitCandidate = async (
  req,
  res
) => {

  try {

    const body = req.body;

    const files = req.files;

    // Age Validation
    if (
      calculateAge(body.dob) < 18
    ) {
      return res.status(400).json({
        message:
          "Minimum age should be 18 years",
      });
    }

    // Documents Validation
    if (
      !files ||
      files.length < 2
    ) {
      return res.status(400).json({
        message:
          "Minimum 2 documents required",
      });
    }

    // Permanent Address Validation
    if (
      body.sameAsResidential ===
      "false"
    ) {

      if (
        !body.perStreet1 ||
        !body.perStreet2
      ) {
        return res.status(400).json({
          message:
            "Permanent address required",
        });
      }
    }

    const fileTypes = Array.isArray(body.fileTypes)
      ? body.fileTypes
      : body.fileTypes
      ? [body.fileTypes]
      : [];

    if (
      fileTypes.length !==
      files.length
    ) {
      files.forEach((file) => {
        try {
          fs.unlinkSync(file.path);
        } catch (err) {}
      });

      return res.status(400).json({
        message:
          "Each uploaded file must have a corresponding file type selection.",
      });
    }

    for (
      let i = 0;
      i < files.length;
      i++
    ) {
      const file = files[i];
      const selectedType =
        fileTypes[i];
      const mimeType =
        file.mimetype;

      if (selectedType === "image") {
        if (!mimeType.startsWith("image/")) {
          files.forEach((file) => {
            try {
              fs.unlinkSync(file.path);
            } catch (err) {}
          });

          return res.status(400).json({
            message:
              "Selected file type is image, but uploaded file is not an image.",
          });
        }
      } else if (selectedType === "pdf") {
        if (mimeType !== "application/pdf") {
          files.forEach((file) => {
            try {
              fs.unlinkSync(file.path);
            } catch (err) {}
          });

          return res.status(400).json({
            message:
              "Selected file type is PDF, but uploaded file is not a PDF.",
          });
        }
      } else {
        files.forEach((file) => {
          try {
            fs.unlinkSync(file.path);
          } catch (err) {}
        });

        return res.status(400).json({
          message:
            "Invalid file type selection. Use image or pdf.",
        });
      }
    }

    const documents =
      files.map(
        (file, index) => ({
          fileName:
            body.fileNames[index],

          fileType: fileTypes[index],

          filePath:
            file.path,
        })
      );

    const candidate =
      await Candidate.create({
        firstName:
          body.firstName,

        lastName:
          body.lastName,

        email:
          body.email,

        dob:
          body.dob,

        residentialAddress: {
          street1:
            body.resStreet1,

          street2:
            body.resStreet2,
        },

        permanentAddress: {
          street1:
            body.perStreet1,

          street2:
            body.perStreet2,
        },

        sameAsResidential:
          body.sameAsResidential,

        documents,
      });

    return res.status(201).json({
      success: true,
      message:
        "Candidate submitted successfully",
      data: candidate,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  submitCandidate,
};