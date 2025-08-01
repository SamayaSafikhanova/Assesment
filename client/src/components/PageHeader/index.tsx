import React from "react";
import { Box, Button, Flex, Text, Select  } from "@chakra-ui/react";
import { RiFolderAddLine } from "react-icons/ri";
const PageHeader: React.FC = () => {
  return (
    <Flex
      width="100%"
      justifyContent="space-between"
      borderBottom={"1px solid lightgray"}
    >
      <Box mb={4}>
        <Text fontSize="2xl" fontWeight="bold">
          Professor-Müəllim Heyəti
        </Text>
        <Text>
          Müəllim heyətinin idarə edilməsi və tədris yükünün təyin edilməsi
        </Text>
      </Box>
      <Box>
        <Flex gap="2">
          <Button colorScheme="blue" mb={4} variant="outline" width="100%">
            <RiFolderAddLine />
            <Text pl={1}>Növbəti il üçün hazırlıq</Text>
          </Button>
          <Box>
            <Select
              outline="black"
              borderColor="gray"
              placeholder="İl seçin"
              width="135px"
            >
              <option defaultValue="one">2024-2025</option>
            </Select>
          </Box>
        </Flex>
      </Box>
    </Flex>
  );
};

export default PageHeader;
