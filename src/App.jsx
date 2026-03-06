import React from "react";
import "./App.css";

import Landing from "./pages/Landing";
import Review from "./Component/PostPage/Review";
import "bootstrap/dist/css/bootstrap.min.css";
// import PostPage from "./Component/PostPage/PostPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NewPostPage from "./pages/NewPostPage";
// import Plus from "./pages/Plus";
import Rating from "./pages/Rating";
import LoginForm from "./pages/LoginForm";
import Email from "./pages/Email";
import Marketplace from "./pages/Marketplace";
import Payment from "./pages/Payment";
import Addpayment from "./pages/Addpayment";
import Confirmorder from "./pages/Confirmorder";
import Success from "./pages/Success";




function App() {  
  return (
    <>
      <BrowserRouter>
      <Routes>  
         <Route path="/" element={<LoginForm />} />
         <Route path="/email" element={<Email />} />
        <Route path="/land" element={<Landing />} />
        <Route path="/postpage" element={<NewPostPage />} />
        {/* <Route path="/plus" element={<Plus />} /> */}
        <Route path="/rating" element={<Rating />} />
        <Route path="/review" element={<Review/>} />
        <Route path="/mark" element={<Marketplace/>} />
        <Route path="/payment" element={<Payment/>} />
        <Route path="/pay" element={<Addpayment/>} />
        <Route path="/order" element={<Confirmorder/>} />
        <Route path="/success" element={<Success/>} />
       
 
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
