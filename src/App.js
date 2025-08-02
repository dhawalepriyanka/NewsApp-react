
import './App.css';

import React,{useState} from 'react'
import Navbar from './component/Navbar';
import News from './component/News';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  
} from "react-router-dom";
import TopLoadingBar from "react-top-loading-bar";

const  App=()=>{
   const pageSize=15;
   const apiKey=process.env.REACT_APP_NEWS_API;
   
   const[progress,setProgress]= useState(0)
  
  
    console.log("Loaded API Key:", apiKey);
    console.log("API KEY directly from env:", process.env.REACT_APP_NEWS_API);
    console.log("ENV KEY:", process.env.REACT_APP_NEWS_API);



    return (
      <>
      <div>
        <Router>
        <Navbar/>
        <TopLoadingBar
        color="#f11946"
        progress={progress}
        
      />
        <Routes>
        <Route exact path="/" element={<News  setProgress={setProgress} apiKey={apiKey} key="sports" pageSize={pageSize} country="us" category="sports" />} />
          <Route exact path="/business" element={<News  setProgress={setProgress} apiKey={apiKey}  key="business" pageSize={pageSize} country="us" category="business" />} />
          <Route exact path="/entertainment" element={<News  setProgress={setProgress} apiKey={apiKey}  key="entertainment" pageSize={pageSize} country="us" category="entertainment" />} />
          <Route exact path="/general" element={<News  setProgress={setProgress} apiKey={apiKey}  key="general" pageSize={pageSize} country="us" category="general" />} />
          <Route exact path="/health" element={<News  setProgress={setProgress} apiKey={apiKey}  key="health" pageSize={pageSize} country="us" category="health" />} />
          <Route exact path="/science" element={<News  setProgress={setProgress} apiKey={apiKey}  key="science" pageSize={pageSize} country="us" category="science" />} />
          <Route exact path="/sports" element={<News  setProgress={setProgress} apiKey={apiKey}  key="sports" pageSize={pageSize} country="us" category="sports" />} />
          <Route exact path="/technology" element={<News  setProgress={setProgress} apiKey={apiKey}  key="technology" pageSize={pageSize} country="us" category="technology" />} />
        </Routes>
        </Router>
      </div>
      </>
    )
  }

export default App;