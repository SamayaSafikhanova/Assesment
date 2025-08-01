import React from "react";
import { Box, Text, Link, Flex } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { IoCloseOutline } from "react-icons/io5";
const AddTeacher: React.FC = () => {
  //ToDo
  return (
    <Box border="1px solid lightgray" height={"100%"}>
      <Flex
        margin={3}
        pb={1}
        justify="space-between"
        borderBottom="1px solid lightgray"
      >
        <Text fontWeight="bold">Yeni müəllim əlavə et</Text>
        <Link
          as={RouterLink}
          to="/teaching/teachingstuff"
          px={4}
          py={2}
          color="gray"
          borderRadius="md"
          fontSize="xs"
          fontWeight="bold"
          _hover={{ color: "black" }}
        >
          <IoCloseOutline />
        </Link>
      </Flex>
    </Box>
  );
};

export default AddTeacher;
