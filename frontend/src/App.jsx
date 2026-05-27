

import CandidateForm from "./components/CandidateForm";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {

  return (
    <>

      <CandidateForm />

      <ToastContainer />

    </>
  );
}

export default App;