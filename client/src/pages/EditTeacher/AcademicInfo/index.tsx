import React from "react";
import {
  Box,
  Text,
  Flex,
  FormControl,
  FormLabel,
  Select,
} from "@chakra-ui/react";
import { SlGraduation } from "react-icons/sl";
import { Controller, Control } from "react-hook-form";
interface AcademicInfoProps {
  control: Control<any, any, any>;
}

const AcademicInfo: React.FC<AcademicInfoProps> = ({ control }) => {
  return (
    <Flex direction="column" gap="12px">
      <Flex alignItems="center" gap={2} mb={2} fontWeight={600}>
        <SlGraduation size={20} />
        <Text>Akademik məlumatlar</Text>
      </Flex>
      <Flex gap={6}>
        <FormControl fontSize="14px">
          <FormLabel>Müəllimin əsas kafedrası</FormLabel>
          <Controller
            name="academic.department"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select {...field} placeholder="Kafedra adı" color="#717680">
                <option value="math">Riyaziyyat</option>
                <option value="physics">Fizika</option>
                <option value="programming">Proqramlasma</option>
              </Select>
            )}
          />
        </FormControl>
        <FormControl fontSize="14px">
          <FormLabel>Elmi dərəcə</FormLabel>
          <Controller
            name="academic.degree"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select {...field} placeholder="Elmi dərəcə" color="#717680">
                <option value="doctor">Felsefe Doktoru</option>
                <option value="scientist">Alim</option>
              </Select>
            )}
          />
        </FormControl>
        <FormControl fontSize="14px">
          <FormLabel>Elmi ad</FormLabel>
          <Controller
            name="academic.title"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select {...field} placeholder="Elmi ad" color="#717680">
                <option value="docent">Dosent</option>
                <option value="phd">PHD</option>
              </Select>
            )}
          />
        </FormControl>
      </Flex>
    </Flex>
  );
};

export default AcademicInfo;
