import React from "react";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import {
  Box,
  Text,
  Flex,
  FormControl,
  FormLabel,
  Input,
  RadioGroup,
  Stack,
  Radio,
} from "@chakra-ui/react";
import { FiUser, FiPhone } from "react-icons/fi";
import { Controller, useForm, Control } from "react-hook-form";
interface PersonalInfoProps {
  control: Control<any, any, any>;
}
const PersonalInfo: React.FC<PersonalInfoProps> = ({ control }) => {
  return (
    <Flex direction="column" gap="8px">
      <Flex alignItems="center" gap={2} mb={2} fontWeight={600}>
        <FiUser size={20} />
        <Text> Şəxsi məlumatlar</Text>
      </Flex>
      <Flex gap={6}>
        <FormControl>
          <FormLabel>Ad </FormLabel>
          <Controller
            name="name"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="Ad" />}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Soyad </FormLabel>
          <Controller
            name="surname"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="Soyad" />}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Ata adi </FormLabel>
          <Controller
            name="patronymic"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="Ata adi" />}
          />
        </FormControl>
      </Flex>
      <Flex gap={6} alignItems="baseline">
        <FormControl>
          <FormLabel htmlFor="status" mt={2}>
            Cinsi
          </FormLabel>
          <Controller
            name="gender"
            render={({ field }) => (
              <RadioGroup {...field} 
             value={field.value} onChange={field.onChange}  
              >
                <Stack direction="row">
                  <Radio value="man">Kisi</Radio>
                  <Radio value="woman">Qadin</Radio>
                </Stack>
              </RadioGroup>
            )}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Doğum tarixi </FormLabel>
          <Box border="1px solid #E9EAEB" borderRadius="6px" padding="8px 15px">
            <Controller
              name="birthDate"
              rules={{ required: true }}
              control={control}
              render={({ field }) => (
                <DatePicker
                  placeholderText="Doğum tarixi"
                  onChange={(date: Date | null) => {
                    field.onChange(date);
                  }}
                  selected={field.value}
                  dateFormat="yyyy-MM-dd"
                />
              )}
            />
          </Box>
        </FormControl>
        <FormControl>
          <FormLabel>ŞV seriya </FormLabel>
          <Controller
            name="cardSerialNumber"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="ŞV seriya" />}
          />
        </FormControl>
      </Flex>
      <Flex gap={6}>
        <FormControl>
          <FormLabel>Finkod </FormLabel>
          <Controller
            name="pin"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="pin" />}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Vətəndaşlıq </FormLabel>
          <Controller
            name="citizenship"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="Ad" />}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Ailə vəziyyəti </FormLabel>
          <Controller
            name="matrialStatus"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Input {...field} placeholder="Ailə vəziyyəti" />
            )}
          />
        </FormControl>
      </Flex>
      <Flex alignItems="center" gap={2} mb={2} fontWeight={600} pt="20px">
        <FiPhone size={20} />
        <Text> Əlaqə məlumatları</Text>
      </Flex>
      <Flex gap={6}>
        <FormControl>
          <FormLabel>Ünvan </FormLabel>
          <Controller
            name="contact.address"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="Ünvan" />}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Qeydiyyat ünvanı </FormLabel>
          <Controller
            name="contact.registrationAddress"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Input {...field} placeholder="Qeydiyyat ünvanı" />
            )}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Mobil nömrə </FormLabel>
          <Controller
            name="contact.phone"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Input {...field} placeholder="Mobil nömrə" />
            )}
          />
        </FormControl>
      </Flex>
      <Flex gap={6}>
        <FormControl>
          <FormLabel>Daxili nömrə </FormLabel>
          <Controller
            name="contact.internalNumber"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Input {...field} placeholder="Daxili nömrə" />
            )}
          />
        </FormControl>
        <FormControl>
          <FormLabel>E-poçt </FormLabel>
          <Controller
            name="contact.email"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <Input {...field} placeholder="E-poçt" />}
          />
        </FormControl>
        <FormControl>
          <FormLabel>İşə başlama tarixi </FormLabel>
          <Box border="1px solid #E9EAEB" borderRadius="6px" padding="8px 15px">
            <Controller
              name="workStartDate"
              rules={{ required: true }}
              control={control}
              render={({ field }) => (
                <DatePicker
                  placeholderText="yyyy-mm-dd"
                  onChange={(date: Date | null) => {
                    field.onChange(date);
                  }}
                  selected={field.value}
                  dateFormat="yyyy-MM-dd"
                />
              )}
            />
          </Box>
        </FormControl>
      </Flex>
    </Flex>
  );
};

export default PersonalInfo;
