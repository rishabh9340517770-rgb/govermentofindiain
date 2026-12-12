import { useState } from 'react';
import { Header } from './components/Header';
import { TraineeMarksTable } from './components/TraineeMarksTable';
import { DEFAULT_TRAINEE } from './data/traineeData';

export default function App() {
  const [photoFailed, setPhotoFailed] = useState(false);

  const trainee = DEFAULT_TRAINEE;

  const traineeFields = [
    { label: 'Roll No', value: trainee.rollNo },
    { label: 'Name', value: trainee.name },
    { label: 'Father Name', value: trainee.fatherName },
    { label: 'Trade Code', value: trainee.tradeCode },
    { label: 'Trade Name', value: trainee.tradeName },
    { label: 'Admission Year', value: trainee.admissionYear },
    { label: 'Date of Birth', value: trainee.dateOfBirth },
    { label: 'ITI Code', value: trainee.itiCode },
    { label: 'ITI Name', value: trainee.itiName },
    { label: 'Shift', value: trainee.shift },
    { label: 'Unit', value: trainee.unit },
    { label: 'Eligible to Reappear', value: trainee.eligibleToReappear },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] md:bg-white text-[#222222] overflow-x-hidden">
      <Header />

      <main className="max-w-[1060px] mx-auto px-3 sm:px-4 pt-4 md:pt-6 pb-14">
        <div className="bg-white rounded-[12px] border border-[#e5e7eb] shadow-[0_1px_6px_rgba(0,0,0,0.05)] p-5 sm:p-6 md:bg-transparent md:rounded-none md:border-0 md:shadow-none md:p-0">
          {/* Section Heading */}
          <h1 className="text-[22px] font-normal text-[#222222] tracking-[-0.01em] mb-6 md:mb-7 border-b border-[#f1f5f9] pb-3 md:border-b-0 md:pb-0">
            Trainee Details
          </h1>

          {/* Content Block matching exact PDF horizontal indent & proportions */}
          <div className="max-w-[900px] mx-auto">
            {/* Centered Oval Trainee Portrait with Crisp Orange Outer Border & White Inner Outline */}
            <div className="flex justify-center mb-6 md:mb-5">
              {!photoFailed ? (
                <div className="w-[108px] h-[124px] rounded-[50%] border-[3.5px] border-[#d86a11] bg-white p-[3px] shrink-0">
                  <div className="w-full h-full rounded-[50%] overflow-hidden bg-white">
                    <img
                      src={trainee.photoUrl}
                      alt={`${trainee.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-[108px] h-[124px] rounded-[50%] border-[3.5px] border-[#d86a11] bg-white p-[3px] shrink-0">
                  <div className="w-full h-full rounded-[50%] bg-[#f3f4f6] flex items-center justify-center text-[13px] font-semibold text-[#555555]">
                    KV
                  </div>
                </div>
              )}
            </div>

            {/* Mobile: Exact Vertical Sequence (Roll No -> Name -> Father Name -> ... -> Eligible to Reappear)
                Desktop: Exact 2-Column Side-by-Side Grid */}
            <section aria-label="Trainee Profile Information" className="mb-8 md:mb-9">
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 gap-y-3.5 md:gap-y-2.5 text-[13px] md:text-[12px] leading-[1.45] text-[#222222]">
                {traineeFields.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col md:grid md:grid-cols-[185px_minmax(0,1fr)] md:gap-2"
                  >
                    <span className="font-semibold text-[#333333] md:font-normal md:text-[#222222]">
                      {field.label}
                    </span>
                    <span className="text-[#4b5563] md:text-[#222222] mt-0.5 md:mt-0 break-words">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Semester-Wise Marks Table */}
            <section aria-label="Semester Marks Statement">
              <TraineeMarksTable trainee={trainee} />
            </section>

            {/* Bottom Result Summary Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-8 sm:gap-x-24 gap-y-2 text-[12.5px] md:text-[12px] text-[#222222]">
              <div>
                <span className="font-semibold">RESULT DATE :</span>{' '}
                <span>{trainee.resultDate}</span>
              </div>
              <div>
                <span className="font-semibold">RESULT:</span>{' '}
                <span>{trainee.resultStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
