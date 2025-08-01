export interface Teacher {
  id: string;
  name: string;
  surname: string;
  patronymic: string;
  gender: string;
  pin: string;
  birthDate: string;
  citizenship: string;
  matrialStatus: string;
  languages: string[];
  status: string;
  email: string;
  cardSerialNumber: string;
  contact: {
    phone: string;
    address: string;
    internalNumber: string;
    registrationAddress: string;
  };
  academic: {
    degree: string;
    title: string;
    state: string;
    stateUnit: string;
    totalHours: string;
    teachLanguages: string[];
    knownLanguages: string[];
    department: string;
  };
  subjects: string[];
}

export interface TeachersData {
  teachers: Teacher[];
}


