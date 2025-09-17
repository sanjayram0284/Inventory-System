import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Add from './add';
import Solditems from './Solditems';
import Support from './Support';
import Messages from './Messages';
import Reports from './Reports';
import Recentpurchase from './Recentpurchase';
import Astock from './Astock';
import Info from './Info';
import User from './User/User';
import UserInfo from './User/Userinfo';
import Login from './Login';

function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Solditems" element={<Solditems />} />
        <Route path="/Add" element={<Add />} />
        <Route path="/Support" element={<Support />} />
        <Route path="/Messages" element={<Messages />} />
        <Route path="/Reports" element={<Reports />} />
        <Route path="/Recentpurchase" element={<Recentpurchase />} />
        <Route path="/Astock" element={<Astock />} />
        <Route path="/Info" element={<Info />} />
        <Route path="/User" element={<User />} />
        <Route path="/User/Userinfo" element={<UserInfo />} />
        <Route path="/Login" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
