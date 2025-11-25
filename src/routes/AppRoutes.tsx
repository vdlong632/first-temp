import { Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";

import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Pricing from "../pages/pricing/Pricing";
import Tokens from "../pages/tokens/Tokens";
import Blog from "../pages/blog/Blog";
import BlogPost from "../pages/blog/BlogPost";
import Contact from "../pages/contact/Contact";
import ErrorPage from "../pages/error/Error";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/tokens" element={<Tokens />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Trang lỗi */}
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
