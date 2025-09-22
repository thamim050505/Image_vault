import "./App.css";
import Header from "./main/Header";
import Content from "./main/Content";
import { useState, useEffect } from "react";
import Filter from "./main/Filter";
import { createClient } from "pexels";
import Footer from "./main/Footer";

function App() {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState("all");
  const [pageToDisplay, setPageToDisplay] = useState(1);
  const [loader, setLoader] = useState(true);

  const API_KEY = "ZlbMAu577lEmYWIcuECW7QAf9pejPR4arZA4yBOZH5hQyiW8kmIxIFnv";

  const client = createClient(API_KEY);

  useEffect(() => {
    setLoader(true);
    client.photos
      .search({ query, per_page: 50, page: pageToDisplay })
      .then((response) => {
        setData(response.photos);
        setLoader(false);
      })
      .catch((error) => {
        console.error("Error fetching photos:", error);
        setLoader(false); 
      });
  }, [query, pageToDisplay]);

  useEffect(() => {
    setPageToDisplay(1);
  }, [query]);

  return (
    <>
      <Header setQuery={setQuery} />
      <Filter setQuery={setQuery} query={query} />
      <Content
        setPageToDisplay={setPageToDisplay}
        pageToDisplay={pageToDisplay}
        query={query}
        data={data}
        loader={loader}
      />
      <Footer />
      
    </>
  );
}

export default App;
