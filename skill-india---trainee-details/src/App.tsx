import { useState } from 'react';
import { Header } from './components/Header';
import { TraineeMarksTable } from './components/TraineeMarksTable';
import { DEFAULT_TRAINEE } from './data/traineeData';

export default function App() {
  const [photoFailed, setPhotoFailed] = useState(false);

  const trainee = DEFAULT_TRAINEE;

  return (
    <div className="min-h-screen bg-white text-[#222222] overflow-x-hidden">
      <Header />

      <main className="max-w-[1060px] mx-auto px-4 pt-4 md:pt-6 pb-14">
        {/* Section Heading */}
        <h1 className="text-[20px] md:text-[22px] font-normal text-[#222222] tracking-[-0.01em] mb-5 md:mb-7">
          Trainee Details
        </h1>

        {/* Content Block matching exact PDF horizontal indent & proportions */}
        <div className="max-w-[900px] mx-auto">
          {/* Centered Oval Trainee Portrait */}
          <div className="flex justify-center mb-5">
            {!photoFailed ? (
              <img
                src={trainee.photoUrl}
                alt={`${trainee.name} portrait`}
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="w-[104px] h-[108px] object-contain"
              />
            ) : (
              <div className="w-[96px] h-[108px] rounded-full border-[3px] border-[#c47f35] bg-[#f3f4f6] flex items-center justify-center text-[13px] font-semibold text-[#555555]">
                KV
              </div>
            )}
          </div>

          {/* Two-Column Trainee Metadata Grid on PC; Single Vertical Stack (Roll No -> Eligible to Reappear) on Phone */}
          <section aria-label="Trainee Profile Information" className="mb-8 md:mb-9">
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 text-[13px] md:text-[12px] leading-[1.45] text-[#222222]">
              {/* Left Column (shown first on mobile: Roll No -> Unit) */}
              <div className="divide-y divide-[#f2f2f2] md:divide-y-0 md:space-y-2.5 border-b border-[#f2f2f2] md:border-b-0">
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Roll No</span>
                  <span className="break-words">{trainee.rollNo}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Father Name</span>
                  <span className="break-words">{trainee.fatherName}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Trade Name</span>
                  <span className="break-words">{trainee.tradeName}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Date of Birth</span>
                  <span className="break-words">{trainee.dateOfBirth}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">ITI Name</span>
                  <span className="break-words">{trainee.itiName}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Unit</span>
                  <span className="break-words">{trainee.unit}</span>
                </div>
              </div>

              {/* Right Column (stacks cleanly below Unit on mobile: Name -> Eligible to Reappear) */}
              <div className="divide-y divide-[#f2f2f2] md:divide-y-0 md:space-y-2.5">
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Name</span>
                  <span className="break-words">{trainee.name}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Trade Code</span>
                  <span className="break-words">{trainee.tradeCode}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Admission Year</span>
                  <span className="break-words">{trainee.admissionYear}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">ITI Code</span>
                  <span className="break-words">{trainee.itiCode}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Shift</span>
                  <span className="break-words">{trainee.shift}</span>
                </div>
                <div className="grid grid-cols-[135px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[185px_minmax(0,1fr)] gap-2 py-2 md:py-0">
                  <span className="text-[#444444] md:text-[#222222]">Eligible to Reappear</span>
                  <span className="break-words">{trainee.eligibleToReappear}</span>
                </div>
              </div>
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
      </main>
    </div>
  );
}
