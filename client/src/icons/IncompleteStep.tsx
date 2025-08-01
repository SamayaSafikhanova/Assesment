import { Icon } from "@chakra-ui/react";
import React from "react";

const IncompleteStep: React.FC<{
  width?: string;
  height?: string;
  color?: string;
}> = ({ width = "24px", height = "24px" }) => {
  return (
    <Icon
      width={width}
      height={height}
      viewBox="0 0 24 24"
      color="white"
      fill="white"
    >
      <path
        d="M12 0.75C18.2132 0.75 23.25 5.7868 23.25 12C23.25 18.2132 18.2132 23.25 12 23.25C5.7868 23.25 0.75 18.2132 0.75 12C0.75 5.7868 5.7868 0.75 12 0.75Z"
        stroke="#E9EAEB"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="4" fill="#D5D7DA" />
    </Icon>
  );
};

export default IncompleteStep;