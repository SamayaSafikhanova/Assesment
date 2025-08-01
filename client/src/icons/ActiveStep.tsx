import { Icon } from "@chakra-ui/react";
import React from "react";

const ActiveStep: React.FC<{
  width?: string;
  height?: string;
  color?: string;
}> = ({ width = "24px", height = "24px" }) => {
  return (
    <Icon width={width} height={height} viewBox="0 0 24 24">
      <path 
        d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
        fill="#346CDC"
      />
      <circle cx="12.5" cy="12" r="4" fill="white" />
    </Icon>
  );
};

export default ActiveStep;
