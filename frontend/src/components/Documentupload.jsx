import { FaPlus } from "react-icons/fa";

import { MdDelete } from "react-icons/md";


const DocumentUpload = ({
  documents,
  setDocuments,
}) => {

  const handleChange = (
    index,
    field,
    value
  ) => {

    const updated = [...documents];

    updated[index][field] = value;

    setDocuments(updated);
  };

  const addDocument = () => {

    setDocuments([
      ...documents,
      {
        fileName: "",
        fileType: "",
        file: null,
      },
    ]);
  };

  const removeDocument = (
    index
  ) => {

    if (documents.length <= 2) {
      return;
    }

    const updated =
      documents.filter(
        (_, i) => i !== index
      );

    setDocuments(updated);
  };

  return (
    <div>

      {documents.map(
        (doc, index) => (

          <div
            key={index}
            className="document-row"
          >

            <div className="form-group">
              <label>
                File Name
                <span className="required">*</span>
              </label>
              <input
                type="text"
                placeholder="File Name"
                value={doc.fileName}
                onChange={(e) =>
                  handleChange(
                    index,
                    "fileName",
                    e.target.value
                  )
                }
              />
            </div>

            <div className="form-group">
              <label>
                Type of File
                <span className="required">*</span>
              </label>
              <select
                value={doc.fileType}
                onChange={(e) =>
                  handleChange(
                    index,
                    "fileType",
                    e.target.value
                  )
                }
              >

                <option value="">
                  Select Type
                </option>

                <option value="image">
                  Image (image, pdf.)
                </option>

                <option value="pdf">
                  PDF (image, pdf.)
                </option>

              </select>
            </div>

            <div className="form-group">
              <label>
                Upload Document
                <span className="required">*</span>
              </label>
              <input
                type="file"
                onChange={(e) =>
                  handleChange(
                    index,
                    "file",
                    e.target.files[0]
                  )
                }
              />
            </div>

            <div className="button-group">

              <button
                type="button"
                onClick={addDocument}
                className="icon-btn add-btn"
                title="Add document"
              >
                <FaPlus />
              </button>

              <button
                type="button"
                onClick={() =>
                  removeDocument(
                    index
                  )
                }
                className="icon-btn delete-btn"
                title="Delete document"
              >
                <MdDelete />
              </button>

            </div>

          </div>
        )
      )}

    </div>
  );
};

export default DocumentUpload;