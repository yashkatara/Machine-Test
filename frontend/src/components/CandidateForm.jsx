import { useState } from "react";

import api from "../services/api";

import DocumentUpload from "./DocumentUpload";

import {
  toast,
} from "react-toastify";

const CandidateForm = () => {

  const [documents,
    setDocuments
  ] = useState([
    {
      fileName: "",
      fileType: "",
      file: null,
    },

    {
      fileName: "",
      fileType: "",
      file: null,
    },
  ]);

  const [sameAddress,
    setSameAddress
  ] = useState(false);

  const [loading,
    setLoading
  ] = useState(false);

  const [formData,
    setFormData
  ] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    resStreet1: "",
    resStreet2: "",
    perStreet1: "",
    perStreet2: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const validateAge = (
    dob
  ) => {

    const today =
      new Date();

    const birthDate =
      new Date(dob);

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

    return age >= 18;
  };

  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    if (
      !validateAge(
        formData.dob
      )
    ) {
      return toast.error(
        "Minimum age should be 18 years"
      );
    }

    if (
      !sameAddress
    ) {

      if (
        !formData.perStreet1 ||
        !formData.perStreet2
      ) {
        return toast.error(
          "Permanent address required"
        );
      }
    }

    const data =
      new FormData();

    Object.keys(formData)
    .forEach((key) => {
      data.append(
        key,
        formData[key]
      );
    });

    data.append(
      "sameAsResidential",
      sameAddress
    );

    documents.forEach(
      (doc) => {

        data.append(
          "fileNames",
          doc.fileName
        );

        data.append(
          "fileTypes",
          doc.fileType
        );

        data.append(
          "documents",
          doc.file
        );
      }
    );

    try {

      setLoading(true);

      const response =
        await api.post(
          "/candidates/submit",
          data
        );

      toast.success(
        response.data.message
      );

    } catch (error) {

      toast.error(
        error.response?.data
          ?.message ||
        "Error"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        bg-gray-100
        flex
        justify-center
        items-center
        p-5
      "
    >

      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          p-8
          rounded-lg
          shadow-lg
          w-full
          max-w-5xl
          space-y-6
        "
      >

        <h1
          className="
            text-3xl
            font-bold
            text-center
          "
        >
          MERN STACK MACHINE TEST
        </h1>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-5
          "
        >

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

          <input
            type="date"
            name="dob"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

        </div>

        <h2
          className="
            text-xl
            font-semibold
          "
        >
          Residential Address
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-5
          "
        >

          <input
            type="text"
            name="resStreet1"
            placeholder="Street 1"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

          <input
            type="text"
            name="resStreet2"
            placeholder="Street 2"
            onChange={handleChange}
            className="
              border
              p-3
              rounded
            "
            required
          />

        </div>

        <div className="flex gap-3">

          <input
            type="checkbox"
            checked={sameAddress}
            onChange={(e) =>
              setSameAddress(
                e.target.checked
              )
            }
          />

          <label>
            Same as Residential Address
          </label>

        </div>

        {!sameAddress && (

          <>
            <h2
              className="
                text-xl
                font-semibold
              "
            >
              Permanent Address
            </h2>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-5
              "
            >

              <input
                type="text"
                name="perStreet1"
                placeholder="Street 1"
                onChange={handleChange}
                className="
                  border
                  p-3
                  rounded
                "
              />

              <input
                type="text"
                name="perStreet2"
                placeholder="Street 2"
                onChange={handleChange}
                className="
                  border
                  p-3
                  rounded
                "
              />

            </div>
          </>
        )}

        <h2
          className="
            text-xl
            font-semibold
          "
        >
          Upload Documents
        </h2>

        <DocumentUpload
          documents={documents}
          setDocuments={setDocuments}
        />

        <div className="flex justify-center">

          <button
            type="submit"
            disabled={loading}
            className="
              bg-black
              text-white
              px-10
              py-3
              rounded
              text-lg
            "
          >

            {loading
              ? "Submitting..."
              : "Submit"}

          </button>

        </div>

      </form>

    </div>
  );
};

export default CandidateForm;