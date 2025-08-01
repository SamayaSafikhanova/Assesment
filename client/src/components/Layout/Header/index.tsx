 
import React from "react";
import { Box,Text } from "@chakra-ui/react";
 

const Header: React.FC = () => {
  return (
    <Box bg="#243C7B" color="white" px={4} py={3}>
      <Text fontSize="xl" fontWeight="bold">
        Digital Academy
      </Text>
    </Box>
  );
};

export default Header;