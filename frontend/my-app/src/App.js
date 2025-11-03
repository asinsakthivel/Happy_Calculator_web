import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";
import AuthLayout from "./components/AuthLayout";

import HomePage from './components/content';
import CalculatorPage from './links/calculator';
import ReceiptPage from './links/receipt';
import TagPage from './links/tag';
import CurrencyPage from './links/currency';
import PercentagePage from './links/percentage';
import Userlogin from "./links/UserLogin";
import Adminlogin from "./links/AdminLogin";

function App() {
  return (
   <Routes>
        <Route path="/"  element={ <MainLayout> <HomePage /> </MainLayout> }  />
        <Route  path="/calculator" element={<MainLayout><CalculatorPage /></MainLayout>}/>
        <Route path="/receipt"element={ <MainLayout> <ReceiptPage /> </MainLayout>}/>
        <Route path="/tag"element={ <MainLayout><TagPage /> </MainLayout> } />
        <Route path="/currency"element={ <MainLayout><CurrencyPage /></MainLayout>}/>
        <Route path="/percentage" element={ <MainLayout> <PercentagePage /></MainLayout>} />
        <Route path="/login/user"element={<AuthLayout><Userlogin /> </AuthLayout> } />
        <Route path="/login/admin" element={<AuthLayout><Adminlogin /></AuthLayout>} />
      </Routes>
  );
}

export default App;
