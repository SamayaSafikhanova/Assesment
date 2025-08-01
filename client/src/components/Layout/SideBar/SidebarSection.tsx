import React from "react";
import {
  Box,
  Flex,
  Text,
  Collapse,
  IconButton,
  VStack,
  Link as ChakraLink,
} from "@chakra-ui/react"; 
import { MdOutlineKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md"; 
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const SidebarSection = ({
  label,
  icon,
  links,
  path,
}: {
  label: string;
  icon: React.ReactNode;
  links: { label: string; to: string }[];
  path: string;
}) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(location.pathname.includes(path));

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <Box width="100%" marginTop="0px!important">
      <Flex
        align="center"
        justify="space-between"
        onClick={toggleOpen}
        cursor="pointer"
        width="100%"
        margin={0}
        py={1}
      >
        <Flex align="center" gap={2}>
          {icon}
          <Text fontWeight="bold">{label}</Text>
        </Flex>
        <IconButton
          aria-label="Toggle"
          icon={isOpen ? <MdKeyboardArrowUp /> : <MdOutlineKeyboardArrowDown />}
          size="sm"
          variant="ghost"
        />
      </Flex>

      <Collapse in={isOpen}>
        <VStack align="start">
          {links.map(({ label, to }) => (
            <ChakraLink
              w="100%"
              pl={6}
              py={1}
              fontSize="sm"
              fontWeight="bold"
              as={Link}
              key={to}
              to={to}
              bg={location.pathname.includes(to) ? "gray.100" : "white"}
            >
              {label}
            </ChakraLink>
          ))}
        </VStack>
      </Collapse>
    </Box>
  );
};

export default SidebarSection;
