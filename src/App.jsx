import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Pages from "./pages/Pages";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/EditPage";
import NotFound from "./pages/NotFound";
import Media from "./pages/Media";
import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";
import Settings from "./pages/Settings";

import EditCategory from "./pages/EditCategory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/pages" element={<Pages />} />

        <Route path="/add-page" element={<AddPage />} />
        <Route path="/media" element={<Media />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/add-category" element={<AddCategory />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="/edit-page/:id" element={<EditPage />} />
        <Route path="/edit-category/:id" element={<EditCategory />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
