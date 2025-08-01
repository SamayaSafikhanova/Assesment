import React from "react";
import { InputGroup, InputLeftElement, Input } from "@chakra-ui/react";
import { CiSearch } from "react-icons/ci";

const Search: React.FC = () => {
  return (
    <InputGroup maxW="300px" borderColor="gray.500">
      <InputLeftElement
        pointerEvents="none"
        children={<CiSearch color="gray.400" size={25}/>}
      />
      <Input type="text" placeholder="Axtar..." />
    </InputGroup>
  );
};

export default Search;
