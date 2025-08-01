import React from "react";
import { Box, Flex, VStack, Link as ChakraLink } from "@chakra-ui/react"; 
import { GrFolderOpen  } from "react-icons/gr";
import { FiFileText } from "react-icons/fi";
import { CiSquareQuestion } from "react-icons/ci";
import SidebarSection from "./SidebarSection";

const SidebarLayout = () => {
  return (
    <Flex height="calc(100vh - 64px)">
      <Box
        bg="white"
        borderRight="1px solid lightgray"
        p={4}
        width="250px"
        fontSize={"sm"}
      >
        <VStack align="start">
          <SidebarSection
            label="Soraqçalar"
            icon={<FiFileText />}
            path="/dictionary"
            links={[
              { label: "Baxış", to: "/dictionary/overview" },
              { label: "Hesabat", to: "/dictionary/reports" },
            ]}
          />
          <SidebarSection
            label="Sorğular"
            icon={<CiSquareQuestion />}
            path="/queries"
            links={[
              { label: "Siyahı", to: "/queries/list" },
              { label: "İmtinalar", to: "/queries/rejects" },
            ]}
          />
          <SidebarSection
            label="Tədris yükü"
            icon={<GrFolderOpen />}
            path="/teaching"
            links={[
              {
                label: "Professor-müəllim heyəti",
                to: "/teaching/teachingstuff",
              },
            ]}
          />
        </VStack>
      </Box>
    </Flex>
  );
};

export default SidebarLayout;
