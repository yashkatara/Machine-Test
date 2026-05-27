const multer = require("multer");

const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        "-" +
        file.originalname
    );
  },
});

const fileFilter = (
  req,
  file,
  cb
) => {

  const imageTypes =
    /jpg|jpeg|png/;

  const pdfTypes =
    /pdf/;

  const extname =
    path.extname(
      file.originalname
    ).toLowerCase();

  if (
    imageTypes.test(extname) ||
    pdfTypes.test(extname)
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only image and pdf files allowed"
      )
    );
  }
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;