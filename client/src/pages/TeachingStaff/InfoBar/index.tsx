import React from "react";
import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Button,
  useDisclosure,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Box,
  Text,
  Flex,
  Image,
} from "@chakra-ui/react";
import { Teacher } from "../../../types";
import PersonalInfo from "./PersonalInfo";
import { FiUser } from "react-icons/fi";
import { SlGraduation } from "react-icons/sl";
import { GoBook } from "react-icons/go";
import { FaRegFileLines } from "react-icons/fa6";
import  AcademicInfo  from "./AcademicInfo";
const InfoBar: React.FC<{ teacher: Teacher }> = ({ teacher }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const tabConfig: { key: string; label: string; icon: JSX.Element }[] = [
    {
      key: "general",
      label: "Şəxsi məlumat",
      icon: <FiUser />,
    },
    {
      key: "academic",
      label: "Akademik məlumat",
      icon: <SlGraduation />,
    },
    {
      key: "subjects",
      label: "Fənlər",
      icon: <GoBook />,
    },
  ];

  return (
    <>
      <Button
        ref={btnRef}
        colorScheme="transparent"
        color="black"
        onClick={onOpen}
      >
        <FaRegFileLines />
        <Text pl={1}> Detallar</Text>
      </Button>

      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        finalFocusRef={btnRef}
      >
        <DrawerOverlay />
        <DrawerContent minWidth="500px">
          <DrawerCloseButton mt="5px" />
          <DrawerHeader pb="8px">Müəllim məlumatları</DrawerHeader>

          <DrawerBody>
            <Flex
              gap={4}
              borderTop="1px solid #dfd7d7"
              paddingTop="16px"
              paddingBottom="16px"
            >
              <Image
                src="/assets/img/teacher.png"
                boxSize="50px"
                borderRadius="full"
                fit="cover"
                alt={`${teacher.name} ${teacher.surname}`}
                mt="5px"
              />
              <Box>
                <Box fontSize="18px" fontWeight="600">
                  {`${teacher.name} ${teacher.surname}  ${teacher.patronymic}`}
                  <Text
                    as="span"
                    borderRadius="6px"
                    color="#B42318"
                    bg="#FEF3F2"
                    fontSize="14px"
                    border="1px solid #FECDCA"
                    ml="8px"
                    p="2px 4px"
                  >
                    {teacher.status}
                  </Text>
                </Box>
                <Flex gap="2" pt="4px">
                  <Text
                    borderRadius="6px"
                    boxShadow="rgba(10, 13, 18,  0.05)"
                    as="span"
                    border="1px solid #D5D7DA"
                    fontSize="12px"
                    p="2px 4px"
                  >
                    {teacher.academic.stateUnit}
                  </Text>
                  <Text
                    borderRadius="6px"
                    boxShadow="rgba(10, 13, 18,  0.05)"
                    as="span"
                    border="1px solid #D5D7DA"
                    fontSize="12px"
                    p="2px 4px"
                  >
                    {teacher.academic.state}
                  </Text>
                </Flex>
              </Box>
            </Flex>
            <Tabs variant="plain">
              <TabList
                bg="#FAFAFA"
                borderRadius="8px"
                border="1px solid #E9EAEB"
                justifyContent="space-between"
              >
                {tabConfig.map((tab) => {
                  return (
                    <Tab
                      color="#717680"
                      fontWeight="bold"
                      fontSize="14px"
                      key={tab.key}
                      _selected={{
                        bg: "white",
                        border: "1px solid #D5D7DA",
                        borderRadius: "8px",
                      }}
                    >
                      {tab.icon}
                      <Text pl={1} mb="2px">
                        {tab.label}
                      </Text>
                    </Tab>
                  );
                })}
              </TabList>

              <TabPanels>
                <TabPanel>
                  <PersonalInfo teacher={teacher} />
                </TabPanel>
                <TabPanel>
                  <Box>
                    <AcademicInfo teacher={teacher} />
                  </Box>
                </TabPanel>
                <TabPanel>
                  <Box>
                   TODO
                  </Box>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default InfoBar;
