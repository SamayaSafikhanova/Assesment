import React, { useState } from "react";
import { Box, Button, Collapse, Text, Flex } from "@chakra-ui/react";
import { MdOutlineKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { FiUser, FiPhone } from "react-icons/fi";
import { Teacher } from "../../../../types";
const PersonalInfo: React.FC<{ teacher: Teacher }> = ({ teacher }) => {
  const [isPersonalOpen, setIsPersonalOpen] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(true);
  const contact = teacher?.contact ;
  return (
    <Flex direction="column" gap={6}>
      <Box>
        <Button
          fontSize="14px"
          variant="unstyled"
          onClick={() => setIsPersonalOpen(!isPersonalOpen)}
          display="flex"
          width="100%"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <FiUser size={20} />
            <Text> Şəxsi məlumatlar</Text>
          </Box>
          {isPersonalOpen ? (
            <MdKeyboardArrowUp />
          ) : (
            <MdOutlineKeyboardArrowDown />
          )}
        </Button>

        <Collapse in={isPersonalOpen}>
          <Flex direction="column" gap={2} fontSize="14px">
            <Flex justify="space-between">
              <Text fontWeight={600}>Ad</Text>
              <Text>{teacher.name}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Soyad</Text>
              <Text>{teacher.surname}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Ata adi</Text>
              <Text>{teacher.patronymic}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Cinsi</Text>
              <Text>{teacher.gender}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Doğum tarixi</Text>
              <Text>{teacher.birthDate}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Finkod</Text>
              <Text>{teacher.pin}</Text>
            </Flex>
          </Flex>
        </Collapse>
      </Box>
      <Box>
        <Button
          fontSize="14px"
          variant="unstyled"
          onClick={() => setIsContactOpen(!isContactOpen)}
          display="flex"
          width="100%"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <FiPhone size={20} />
            <Text> Əlaqə məlumatları</Text>
          </Box>
          {isContactOpen ? (
            <MdKeyboardArrowUp />
          ) : (
            <MdOutlineKeyboardArrowDown />
          )}
        </Button>

        <Collapse in={isContactOpen}>
          <Flex direction="column" gap={2} fontSize="14px">
            <Flex justify="space-between">
              <Text fontWeight={600}>Mobil nömrə</Text>
              <Text>{contact.phone}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Daxili nömrə</Text>
              <Text>{contact.internalNumber}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Ünvan</Text>
              <Text>{contact.address}</Text>
            </Flex>
            <Flex justify="space-between">
              <Text fontWeight={600}>Qeydiyyat</Text>
              <Text>{contact.registrationAddress}</Text>
            </Flex>
          </Flex>
        </Collapse>
      </Box>
    </Flex>
  );
};

export default PersonalInfo;
