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
    <div className="space-y-4">

      {documents.map(
        (doc, index) => (

          <div
            key={index}
            className="
              grid
              grid-cols-1
              md:grid-cols-4
              gap-4
            "
          >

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
              className="
                border
                p-2
                rounded
              "
            />

            <select
              value={doc.fileType}
              onChange={(e) =>
                handleChange(
                  index,
                  "fileType",
                  e.target.value
                )
              }
              className="
                border
                p-2
                rounded
              "
            >

              <option value="">
                Select Type
              </option>

              <option value="image">
                Image
              </option>

              <option value="pdf">
                PDF
              </option>

            </select>

            <input
              type="file"
              onChange={(e) =>
                handleChange(
                  index,
                  "file",
                  e.target.files[0]
                )
              }
              className="
                border
                p-2
                rounded
              "
            />

            <div className="flex gap-2">

              <button
                type="button"
                onClick={addDocument}
                className="
                  bg-black
                  text-white
                  p-3
                  rounded
                "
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
                className="
                  bg-red-500
                  text-white
                  p-3
                  rounded
                "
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