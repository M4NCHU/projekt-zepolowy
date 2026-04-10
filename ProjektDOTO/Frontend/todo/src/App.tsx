import React from "react";
import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Router from "./pages/router";
import Layout from "./components/Layout/Layout";
import { SidebarProvider } from "./context/SidebarContext";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <>
      <BrowserRouter>
        <UserProvider>
          <SidebarProvider>
            <Layout>
              <Router />
            </Layout>
          </SidebarProvider>
        </UserProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
