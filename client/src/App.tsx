import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import TeachingStaff from "./pages/TeachingStaff";
import NotFound from "./pages/NotFound";
import AddTeacher from "./pages/AddTeacher";
import EditTeacher from "./pages/EditTeacher";
const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={<Navigate to="/teaching/teachingstuff" replace />}
        />
        <Route path="teaching/teachingstuff" element={<TeachingStaff />} />
        <Route
          path="teachingstaff/:id/edit"
          element={<EditTeacher />}
        />
        <Route path="addteacher" element={<AddTeacher />} /> 
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
