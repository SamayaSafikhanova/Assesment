import React from "react";
import { Box, Button, Flex, Link, Text, Image } from "@chakra-ui/react";
import {
  Stepper,
  Step,
  StepIndicator,
  StepStatus,
  StepIcon,
  StepTitle,
  StepSeparator,
} from "@chakra-ui/stepper";
import { FaArrowLeftLong } from "react-icons/fa6";
import PersonalInfo from "./PersonalInfo";
import AcademicInfo from "./AcademicInfo";
import Subjects from "./Subjects";
import IncompleteStep from "../../icons/IncompleteStep";
import ActiveStep from "../../icons/ActiveStep";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { Link as RouterLink } from "react-router-dom";
import { Teacher } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTeacher } from "../../api/teachers";
import { useGetTeacher } from "../../hooks/useGetTeacher";
const EditTeacher: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const { data, isLoading, error } = useGetTeacher(id);
  const methods = useForm({
    defaultValues:
      id && data
        ? {
            ...data,
            birthDate: data.workStartDate ? new Date(data.birthDate) : null,
            workStartDate: data.workStartDate
              ? new Date(data.workStartDate)
              : null,
          }
        : ({} as unknown),
  });
  const { control, reset, handleSubmit } = methods;

  // TODO:CUSTOM HOOK FOR MUTATION
  const queryClient = useQueryClient(); 
  const { mutate, isPending, isSuccess, isError } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Teacher }) =>
      updateTeacher(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teacher"] });
      navigate("/teaching/teachingstuff");
    },
    onError: (error) => {
      // TODO: show error page
      console.error("Failed to update:", error);
    },
  });

  const steps = [
    {
      id: 0,
      component: <PersonalInfo control={control} />,
      title: "Şəxsi məlumatlar",
    },
    {
      id: 1,
      component: <AcademicInfo control={control} />,
      title: "Akademik məlumatlar",
    },
    { id: 2, component: <Subjects />, title: "Tədris etdiyi fənlər" },
  ];


  const [activeStep, setActiveStep] = React.useState(0);
  const goToNext = () =>
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  const goToPrevious = () => setActiveStep((prev) => Math.max(prev - 1, 0));
  React.useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);
  const onSubmit = (data: Teacher) => {
    if (!id) return;
    mutate({ id, data });
  };
  return (
    <FormProvider {...methods}>
      <Box as="form" onSubmit={methods.handleSubmit(onSubmit)} height="100%">
        <Flex
          border="1px solid #E9EAEB"
          height={"100%"}
          p="24px 16px"
          direction="column"
        >
          <Flex justifyContent={"space-between"} alignContent={"center"}>
            <Link
              as={RouterLink}
              to="/teaching/teachingstuff"
              color="#2B58CA"
              fontWeight="bold"
              _hover={{ color: "black" }}
            >
              <Flex alignItems="center" gap="2">
                <FaArrowLeftLong />
                <Text>Geri</Text>
              </Flex>
            </Link>
            <Button bg="#346CDC" color="white" type="submit">
              Yadda saxla
            </Button>
          </Flex>
          <Flex
            gap={4}
            borderBottom="1px solid #dfd7d7"
            alignItems="center"
            pb="15px"
            mb="25px"
          >
            <Image
              src="/assets/img/teacher.png"
              boxSize="50px"
              borderRadius="full"
              fit="cover"
              alt="Teacher Avatar"
              mt="5px"
            />

            <Box fontSize="18px" fontWeight="600">
              {`${data?.name} ${data?.surname}  ${data?.patronymic}`}
            </Box>
          </Flex>
          <Flex height="100%" gap="24px">
            <Stepper
              index={activeStep}
              orientation="vertical"
              gap="0"
              height="150px"
            >
              {steps.map((step, index) => (
                <Step key={index}>
                  <StepIndicator>
                    <StepStatus
                      complete={<StepIcon bg="#346CDC" />}
                      active={<ActiveStep />}
                      incomplete={<IncompleteStep />}
                    />
                  </StepIndicator>
                  <StepSeparator />
                  <StepTitle style={{ marginTop: "3px" }}>
                    {step.title}
                  </StepTitle>
                </Step>
              ))}
            </Stepper>
            <Flex
              direction="column"
              borderLeft="1px solid #E9EAEB"
              p="0px 20px"
              flex="1"
              justifyContent={"space-between"}
            >
              <Box maxW="800px">{steps[activeStep]?.component ?? null}</Box>
              <Flex justifyContent="space-between">
                <Button
                  onClick={goToPrevious}
                  display={activeStep === 0 ? "none" : "block"}
                >
                  Geri
                </Button>
                <Button
                  marginLeft="auto"
                  onClick={goToNext}
                  display={activeStep === steps.length - 1 ? "none" : "block"}
                >
                  İrəli
                </Button>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </FormProvider>
  );
};

export default EditTeacher;
