import React from "react";
import {
  Box,
  Flex,
  Link,
  Text,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  IconButton,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import InfoBar from "./InfoBar";
import PageHeader from "../../components/PageHeader";
import Searh from "../../components/Search";
import { SlOptionsVertical } from "react-icons/sl";
import { useQuery } from "@tanstack/react-query";
import { Teacher } from "../../types";
import { fetchTeachers } from "../../api/teachers";
import { FiUserPlus } from "react-icons/fi";
import { CiEdit } from "react-icons/ci";
const TeachingStaff: React.FC = () => {
  const {
    data: teachers,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["teachers"],
    queryFn: fetchTeachers,
  });
  if (isLoading) return <Text>Loading...</Text>;
  if (isError) return <Text>Error: {error.message}</Text>;
  return (
    <Flex
      width="100%"
      justifyContent="space-between"
      direction={"column"}
      gap="6"
    >
      <PageHeader />

      <Flex width="100%" justifyContent="space-between">
        <Box>
          <Text as="span" fontSize="md">
            Tədris yükü statusu
          </Text>
          <Text
            as="span"
            fontSize="xs"
            margin="10px"
            border="1px solid burlywood"
            fontWeight="bold"
            color="brown"
            padding="4px"
            borderRadius="4px"
          >
            Təsdiq gözləyir
          </Text>
        </Box>

        <Flex gap="2">
          <Searh />
          <Box>
            <Link
              display="flex"
              alignItems="center"
              justifyContent="center"
              width="185px"
              as={RouterLink}
              to="/addteacher"
              px={4}
              py={2}
              bg="#346CDC"
              color="white"
              borderRadius="md"
              fontSize="md"
              fontWeight="bold"
              _hover={{ bg: "blue.600" }}
            >
              <FiUserPlus />
              <Text pl={2} as="span"> 
                Müəllim əlavə et
              </Text>
            </Link>
          </Box>
        </Flex>
      </Flex>
      <TableContainer boxShadow="0 0 1px #888" width="100%" borderRadius="md">
        <Table variant="simple" size="md">
          <Thead>
            <Tr>
              <Th>№</Th>
              <Th>Ad, Soyad</Th>
              <Th>Cinsi</Th>
              <Th>Finkod</Th>
              <Th>Doğum tarixi</Th>
              <Th>Stat vahidi</Th>
              <Th>Cem saat</Th>
              <Th>Tedris apardigi diller</Th>
              <Th>Esas kafedra</Th>
              <Th>Status</Th>
            </Tr>
          </Thead>
          <Tbody>
            {teachers?.map((item: Teacher, index: number) => {
              return (
                <Tr key={item.id} fontSize="sm">
                  <Td>{index + 1}</Td>
                  <Td>{item.name}</Td>
                  <Td>{item.gender}</Td>
                  <Td>{item.pin}</Td>
                  <Td>{item.birthDate}</Td>
                  <Td>{item.academic.stateUnit}</Td>
                  <Td>{item.academic.totalHours}</Td>
                  <Td>
                    {item.academic.teachLanguages?.map(
                      (lang: string, index: number) => {
                        return (
                          <Text
                            as="span"
                            key={index}
                            fontSize="sm"
                            p="3px"
                            m="3px"
                          >
                            {lang}
                          </Text>
                        );
                      }
                    )}
                  </Td>

                  <Td>{item.academic.department}</Td>
                  <Td>{item.status}</Td>
                  <Td style={{ padding: "7px 22px" }}>
                    <Menu>
                      <MenuButton
                        as={IconButton}
                        aria-label="Options"
                        icon={<SlOptionsVertical />}
                        variant="outline"
                      />
                      <MenuList padding="4px">
                        <MenuItem>
                          <InfoBar
                            teacher={teachers.find(
                              (t: Teacher) => t.id === item.id
                            )}
                          />
                        </MenuItem>
                        <MenuItem>
                          <Link
                            as={RouterLink}
                            to={`/teachingstaff/${item.id}/edit`}
                            display="flex"
                            alignItems="center"
                            gap="2"
                            fontWeight={"bold"}
                            p="0px 15px"
                          >
                            <CiEdit />
                            <Text>Düzəliş et</Text>
                          </Link>
                        </MenuItem>
                      </MenuList>
                    </Menu>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  );
};

export default TeachingStaff;
