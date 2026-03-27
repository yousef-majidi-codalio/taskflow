
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Myprojects from "./pages/Myprojects";
import Projectdetail from "./pages/Projectdetail";
import Tasks from "./pages/Tasks";
import Taskdetail from "./pages/Taskdetail";
import Team from "./pages/Team";
import Teammembers from "./pages/Teammembers";
import Memberdetail from "./pages/Memberdetail";
import Reports from "./pages/Reports";
import Projectreports from "./pages/Projectreports";
import Teamreports from "./pages/Teamreports";
import Settings from "./pages/Settings";
import Profilesettings from "./pages/Profilesettings";
import Accountsettings from "./pages/Accountsettings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/my-projects" element={<Myprojects />} />
      <Route path="/projects/:id" element={<Projectdetail />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/tasks/:id" element={<Taskdetail />} />
      <Route path="/team" element={<Team />} />
      <Route path="/team/members" element={<Teammembers />} />
      <Route path="/team/members/:id" element={<Memberdetail />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/reports/projects" element={<Projectreports />} />
      <Route path="/reports/team" element={<Teamreports />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/profile" element={<Profilesettings />} />
      <Route path="/settings/account" element={<Accountsettings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
