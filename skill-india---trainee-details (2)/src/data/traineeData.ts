export interface TraineeRecord {
  rollNo: string;
  name: string;
  fatherName: string;
  tradeCode: string;
  tradeName: string;
  admissionYear: string;
  dateOfBirth: string;
  itiCode: string;
  itiName: string;
  itiAddress: string;
  examinationCenterAddress: string;
  shift: string;
  unit: string;
  trainingDuration: string;
  nsqfLevel: string;
  credits: string;
  certified: string;
  certificateIssueDate: string;
  photoUrl: string;
}

export const DEFAULT_TRAINEE: TraineeRecord = {
  rollNo: 'R140823018928',
  name: 'KAMLESH VARMA',
  fatherName: 'GANGARAM VARMA',
  tradeCode: '227',
  tradeName: 'Fitter',
  admissionYear: '2023',
  dateOfBirth: '11-Aug-2005',
  itiCode: 'PU23OOO490',
  itiName: 'ADITYA PRIVETE INDUSTRIAL,SATNA',
  itiAddress: '95 MAHADEVA ROAD SATNA, SATNA, MADHYA PRADESH- 485001',
  examinationCenterAddress:
    '5226-ADITYA COLLEGE OF TECHNOLOGY AND SCIENCE SATNA, 95, DHAWARI-MAHADEVA RD, SHERGANJ, SATNA, MADHYA PRADESH 485001',
  shift: '3',
  unit: '1',
  trainingDuration: '2023-2025',
  nsqfLevel: '4',
  credits: 'N/A',
  certified: 'Yes',
  certificateIssueDate: '03-Dec-2025',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_4.41.33_AM_4e2e4ac5.jpeg',
};
