import React from "react";
import { Route, Routes } from "react-router-dom";

import HolisticReportCard from "./pages/HolisticReportCard";
import GenerateHPC from "./pages/GenerateHPC";

function AppRoutes() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<HolisticReportCard />} />
      <Route
        path="/holistic-report-card-software"
        element={<HolisticReportCard />}
      />

      {/* Dynamic Generate HPC Page */}
      <Route
        path="/generate-hpc/:stage"
        element={<GenerateHPC />}
      />

      {/* Optional 404 fallback */}
      <Route
        path="*"
        element={<HolisticReportCard />}
      />
    </Routes>
  );
}

export default AppRoutes;