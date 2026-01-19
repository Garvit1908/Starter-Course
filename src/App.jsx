import Cards from "../components/Cards.jsx";
import Filter from "../components/filter";
import Navbar from "../components/navbar";
import Loader from "../components/Spinner.jsx";
import { filterData, apiUrl } from "./data.js";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [courses, setCourses] = useState({});

  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  async function fetchData() {
    setLoading(true);

    try {
      const res = await fetch(apiUrl);
      const output = await res.json();
      setCourses(output.data)
      console.log("API response:", output.data);

    } catch (error) {
      toast.error("Error Network Issue")
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex-col flex bg-gray-800">
      <Navbar />
      <Filter filterdata={filterData} setCategory={setCategory} />


      <Toaster position="top-right" />
      {loading ? (
              <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-black/40 z-50">
                  <Loader />
               </div>
              ) : (
                   <Cards courses={courses} category={category} />
              )}

    </div>
  );
}

export default App;
