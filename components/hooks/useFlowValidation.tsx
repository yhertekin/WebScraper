import { useContext } from "react";
import { FlowValidationContext } from "../context/FlowValidationContext";

export default function useFlowValidation() {
  const context = useContext(FlowValidationContext);
  if (!context) {
    throw Error(
      "useFlowValidation must be used within a FlowValidationContext",
    );
  }
  return context;
}
