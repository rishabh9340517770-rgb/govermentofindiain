export interface SemesterMarkRow {
  sNo: number;
  semester: string;
  paper1Max: number;
  paper1Secured: number;
  paper2Max: number;
  paper2Secured: number;
  paper3Max: number | null;
  paper3Secured: number | null;
  practicalMax: number;
  practicalSecured: number;
  totalMax: number;
  totalSecured: number;
}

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
  shift: string;
  unit: string;
  eligibleToReappear: string;
  photoUrl: string;
  resultDate: string;
  resultStatus: string;
  semesters: SemesterMarkRow[];
  totals: {
    paper1Max: number;
    paper1Secured: number;
    paper2Max: number;
    paper2Secured: number;
    paper3Max: number;
    paper3Secured: number;
    practicalMax: number;
    practicalSecured: number;
    totalMax: number;
    totalSecured: number;
  };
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
  shift: '3',
  unit: '1',
  eligibleToReappear: 'No',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_4.41.33_AM_4e2e4ac5.jpeg',
  resultDate: '28-Nov-2025',
  resultStatus: 'Pass',
  semesters: [
    {
      sNo: 1,
      semester: 'Semester-1',
      paper1Max: 220,
      paper1Secured: 137,
      paper2Max: 180,
      paper2Secured: 69,
      paper3Max: null,
      paper3Secured: null,
      practicalMax: 300,
      practicalSecured: 207,
      totalMax: 700,
      totalSecured: 413,
    },
    {
      sNo: 2,
      semester: 'Semester-2',
      paper1Max: 170,
      paper1Secured: 85,
      paper2Max: 135,
      paper2Secured: 82,
      paper3Max: 95,
      paper3Secured: 57,
      practicalMax: 300,
      practicalSecured: 220,
      totalMax: 700,
      totalSecured: 444,
    },
    {
      sNo: 3,
      semester: 'Semester-3',
      paper1Max: 170,
      paper1Secured: 75,
      paper2Max: 85,
      paper2Secured: 59,
      paper3Max: 95,
      paper3Secured: 56,
      practicalMax: 300,
      practicalSecured: 209,
      totalMax: 650,
      totalSecured: 399,
    },
    {
      sNo: 4,
      semester: 'Semester-4',
      paper1Max: 170,
      paper1Secured: 82,
      paper2Max: 85,
      paper2Secured: 40,
      paper3Max: 95,
      paper3Secured: 57,
      practicalMax: 300,
      practicalSecured: 239,
      totalMax: 650,
      totalSecured: 418,
    },
  ],
  totals: {
    paper1Max: 730,
    paper1Secured: 379,
    paper2Max: 485,
    paper2Secured: 250,
    paper3Max: 285,
    paper3Secured: 170,
    practicalMax: 1200,
    practicalSecured: 875,
    totalMax: 2700,
    totalSecured: 1674,
  },
};
