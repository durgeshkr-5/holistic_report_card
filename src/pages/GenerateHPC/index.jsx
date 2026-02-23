import React from "react";
import { useParams, Navigate } from "react-router-dom";

import FoundationLayout from "./foundation/FoundationLayout";
import PreparatoryForm from "./forms/PreparatoryForm";
import MiddleForm from "./forms/MiddleForm";
import SecondaryForm from "./forms/SecondaryForm";

const stageForms = {
  foundation: FoundationLayout,
  preparatory: PreparatoryForm,
  middle: MiddleForm,
  secondary: SecondaryForm,
};

const GenerateHPC = () => {
  const { stage } = useParams();

  const Component = stageForms[stage];

  if (!Component) {
    return <Navigate to="/" />;
  }

  // 🔥 FOUNDATION IS FULLSCREEN DASHBOARD
  if (stage === "foundation") {
    return <Component />;
  }

  // Other stages can still use generic layout (temporary)
  return (
    <div style={{ padding: "60px" }}>
      <Component />
    </div>
  );
};

export default GenerateHPC;