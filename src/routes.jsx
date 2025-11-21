import React from 'react';
import { Routes as Switch, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Schedule from './pages/Schedule';
import Performance from './pages/Performance';
import Insights from './pages/Insights';
import Login from './pages/Login';

function Routes() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/login" element={<Login />} />
      </Switch>
      <Footer />
    </>
  );
}

export default Routes;
