import React from "react";
import { FoundationProvider } from "./context/FoundationContext";
import FoundationSidebar from "./FoundationSidebar";
import FoundationPreview from "./FoundationPreview";
import "./styles/foundation.scss";

import GeneralInfo from "./steps/GeneralInfo";

const FoundationLayout = () => {
  return (
    <FoundationProvider>
      <div className="foundation-container">
        <FoundationSidebar />

        <div className="foundation-content">
          <GeneralInfo />
        </div>

        <div className="foundation-preview">
          <FoundationPreview />
        </div>
      </div>
    </FoundationProvider>
  );
};

export default FoundationLayout;