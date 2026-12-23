import { useState } from "react";
import "./styles/main.scss";
import IntroDoor from "./components/home/IntroDoor";
import FastDiagnosis from "./components/home/FastDiagnosis";
import NewsTab from "./components/home/NewsTab";
import "./App.css";

function App() {
  return (
    <>
      <IntroDoor />
      <FastDiagnosis />
      <NewsTab />
    </>
  );
}

export default App;
