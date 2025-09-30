import { useState } from "react";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";

function App() {
  const [data, setData] = useState([]);
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);
  return (
    <>
      <Navbar />
      <Banner
        inProgress={inProgress}
        setInProgress={setInProgress}
        resolved={resolved}
        setResolved={setResolved}
      />
      <Main
        inProgress={inProgress}
        setInProgress={setInProgress}
        resolved={resolved}
        setResolved={setResolved}
        data={data}
        setData={setData}
      />
      <Footer />
      <Toaster position="top-right" />
      <ToastContainer />
    </>
  );
}

export default App;
