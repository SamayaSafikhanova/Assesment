 
import { useQuery } from "@tanstack/react-query";
 
import { getTeacher } from "../api/teachers";
export const useGetTeacher = (id?: string) =>
  useQuery({
    queryKey: ["teacher", id],
    queryFn: () => getTeacher(id!),
    enabled: !!id,
  });