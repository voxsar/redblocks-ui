import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import DocsPage from "@/pages/docs";
import PricingPage from "@/pages/pricing";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import CreateUser from "@/pages/users/create";
import IndexUser from "@/pages/users/index";
import CreateDepartment from "@/pages/departments/create";
import IndexDepartment from "@/pages/departments/index";
import Login from "@/pages/login";

function App() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<IndexUser />} path="/users" />
      <Route element={<CreateUser />} path="/users/create" />
      <Route element={<IndexDepartment />} path="/departments" />
      <Route element={<CreateDepartment />} path="/departments/create" />
      <Route element={<BlogPage />} path="/blog" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<Login />} path="/login" />
    </Routes>
  );
}

export default App;
