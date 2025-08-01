import React, { useState } from "react";
import { Box, Button, Collapse, Text, Flex } from "@chakra-ui/react";
import { MdOutlineKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { SlGraduation } from "react-icons/sl";
import { IoLanguage } from "react-icons/io5";
import { Teacher } from "../../../../types";
const AcademicInfo: React.FC<{ teacher: Teacher }> = ({ teacher }) => {
  const [isAcademicOpen, setIsAcademicOpen] = useState(true);
  const [isLangOpen, setIsLangOpen] = useState(true);
  const academic = teacher?.academic;
  return (
    <Flex direction="column" gap={6}>
      <Box>
        <Button
          fontSize="14px"
          variant="unstyled"
          onClick={() => setIsAcademicOpen(!isAcademicOpen)}
          display="flex"
          width="100%"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <SlGraduation size={20} />
            <Text>Akademik məlumatlar</Text>
          </Box>
          {isAcademicOpen ? (
            <MdKeyboardArrowUp />
          ) : (
            <MdOutlineKeyboardArrowDown />
          )}
        </Button>

        <Collapse in={isAcademicOpen}>
          <Flex direction="column" gap={2} fontSize="14px">
            <Flex justify="space-between">
              <Text fontWeight={600}>Müəllimin əsas kafedrası </Text>
              <Text>{academic.department}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Elmi dərəcə</Text>
              <Text>{academic.degree}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Elmi ad</Text>
              <Text>{academic.title}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Maksimal saat</Text>
              <Text>{academic.totalHours}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Ştat vahidi</Text>
              <Text>{academic.stateUnit}</Text>
            </Flex>
          </Flex>
        </Collapse>
      </Box>
      <Box>
        <Button
          fontSize="14px"
          variant="unstyled"
          onClick={() => setIsLangOpen(!isLangOpen)}
          display="flex"
          width="100%"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <IoLanguage size={20} />
            <Text>Dil bilikləri</Text>
          </Box>
          {isLangOpen ? <MdKeyboardArrowUp /> : <MdOutlineKeyboardArrowDown />}
        </Button>

        <Collapse in={isLangOpen}>
          <Flex direction="column" gap={2} fontSize="14px">
            <Flex justify="space-between">
              <Text fontWeight={600}>Müəllimin əsas kafedrası </Text>
              <Text>{teacher.name}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Elmi dərəcə</Text>
              <Text>{teacher.surname}</Text>
            </Flex>
          </Flex>
        </Collapse>
      </Box>
    </Flex>
  );
};

export default AcademicInfo;
