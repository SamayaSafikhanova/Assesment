import React from "react";
import { Box, Flex, Link as ChakraLink } from "@chakra-ui/react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./SideBar";
const Layout: React.FC = () => {
  return (
    <Flex direction="column" height="100vh">
      <Header />
      <Flex flex="1">
        <Sidebar />
        <Box flex="1" p={6} overflow={"auto"}>
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
};

export default Layout;
