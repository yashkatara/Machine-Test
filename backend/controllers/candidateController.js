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

    const documents =
      files.map(
        (file, index) => ({
          fileName:
            body.fileNames[index],

          fileType:
            body.fileTypes[index],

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