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
    <div className="container">

      <form
        onSubmit={handleSubmit}
        className="form-container"
      >

        <h1 className="title">
          MERN STACK MACHINE TEST
        </h1>

        <div className="grid-2">

          <div className="form-group">
            <label>
              First Name
              <span className="required">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              placeholder="Enter your first name here..."
              onChange={handleChange}
              value={formData.firstName}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Last Name
              <span className="required">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              placeholder="Enter your last name here..."
              onChange={handleChange}
              value={formData.lastName}
              required
            />
          </div>

          <div className="form-group">
            <label>
              E-mail
              <span className="required">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="ex: myname@example.com"
              onChange={handleChange}
              value={formData.email}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Date of Birth
              <span className="required">*</span>
            </label>
            <input
              type="date"
              name="dob"
              onChange={handleChange}
              value={formData.dob}
              required
            />
            <small>(Min. age should be 18 Years)</small>
          </div>

        </div>

        <h2 className="section-title">
          Residential Address
        </h2>

        <div className="grid-2">

          <div className="form-group">
            <label>
              Street 1
              <span className="required">*</span>
            </label>
            <input
              type="text"
              name="resStreet1"
              onChange={handleChange}
              value={formData.resStreet1}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Street 2
              <span className="required">*</span>
            </label>
            <input
              type="text"
              name="resStreet2"
              onChange={handleChange}
              value={formData.resStreet2}
              required
            />
          </div>

        </div>

        <div className="checkbox-container">

          <input
            type="checkbox"
            id="sameAddress"
            checked={sameAddress}
            onChange={(e) =>
              setSameAddress(
                e.target.checked
              )
            }
          />

          <label htmlFor="sameAddress">
            Same as Residential Address
          </label>

        </div>

        {!sameAddress && (

          <>
            <h2 className="section-title">
              Permanent Address
            </h2>

            <div className="grid-2">

              <div className="form-group">
                <label>
                  Street 1
                  <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="perStreet1"
                  onChange={handleChange}
                  value={formData.perStreet1}
                />
              </div>

              <div className="form-group">
                <label>
                  Street 2
                  <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="perStreet2"
                  onChange={handleChange}
                  value={formData.perStreet2}
                />
              </div>

            </div>
          </>
        )}

        <h2 className="section-title">
          Upload Documents
        </h2>

        <DocumentUpload
          documents={documents}
          setDocuments={setDocuments}
        />

        <div className="submit-container">

          <button
            type="submit"
            disabled={loading}
            className="submit-btn"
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