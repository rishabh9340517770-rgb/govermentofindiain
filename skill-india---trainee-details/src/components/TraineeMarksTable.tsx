import React from 'react';
import { TraineeRecord } from '../data/traineeData';

interface TraineeMarksTableProps {
  trainee: TraineeRecord;
}

export const TraineeMarksTable: React.FC<TraineeMarksTableProps> = ({ trainee }) => {
  return (
    <div className="w-full max-w-full">
      <p className="md:hidden text-[11px] text-[#6b7280] mb-1.5 text-right no-print">
        Swipe table left/right to view all marks →
      </p>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-center tabular-nums">
        <thead>
          <tr className="text-[11px] font-semibold text-[#1f2937] leading-[1.35]">
            <th className="py-2.5 px-1.5 font-semibold align-bottom w-[42px]">
              S.
              <br />
              No.
            </th>
            <th className="py-2.5 px-2 font-semibold align-middle w-[78px]">Semester</th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-I
              <br />
              Max. Marks
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-I Marks
              <br />
              Secured
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-II
              <br />
              Max. Marks
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-II Marks
              <br />
              Secured
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-III
              <br />
              Max. Marks
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Paper-III Marks
              <br />
              Secured
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Practical Max.
              <br />
              Marks
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Practical Marks
              <br />
              Secured
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Total Max.
              <br />
              Marks
            </th>
            <th className="py-2.5 px-1.5 font-semibold align-middle">
              Total Marks
              <br />
              Secured
            </th>
          </tr>
        </thead>
        <tbody className="text-[11.5px] font-normal text-[#222222]">
          {trainee.semesters.map((row) => {
            const [semPrefix, semNum] = row.semester.split('-');
            return (
              <tr key={row.sNo} className="bg-[#fbfbfb] border-y border-white">
                <td className="py-3.5 px-1.5">{row.sNo}</td>
                <td className="py-3.5 px-2 leading-[1.3]">
                  {semPrefix}-
                  <br />
                  {semNum}
                </td>
                <td className="py-3.5 px-1.5">{row.paper1Max}</td>
                <td className="py-3.5 px-1.5">{row.paper1Secured}</td>
                <td className="py-3.5 px-1.5">{row.paper2Max}</td>
                <td className="py-3.5 px-1.5">{row.paper2Secured}</td>
                <td className="py-3.5 px-1.5 tracking-[1px]">
                  {row.paper3Max !== null ? row.paper3Max : '•••'}
                </td>
                <td className="py-3.5 px-1.5 tracking-[1px]">
                  {row.paper3Secured !== null ? row.paper3Secured : '•••'}
                </td>
                <td className="py-3.5 px-1.5">{row.practicalMax}</td>
                <td className="py-3.5 px-1.5">{row.practicalSecured}</td>
                <td className="py-3.5 px-1.5">{row.totalMax}</td>
                <td className="py-3.5 px-1.5">{row.totalSecured}</td>
              </tr>
            );
          })}

          <tr className="bg-white text-[11.5px] font-normal text-[#222222]">
            <td className="py-4 px-1.5"></td>
            <td className="py-4 px-2">Total</td>
            <td className="py-4 px-1.5">{trainee.totals.paper1Max}</td>
            <td className="py-4 px-1.5">{trainee.totals.paper1Secured}</td>
            <td className="py-4 px-1.5">{trainee.totals.paper2Max}</td>
            <td className="py-4 px-1.5">{trainee.totals.paper2Secured}</td>
            <td className="py-4 px-1.5">{trainee.totals.paper3Max}</td>
            <td className="py-4 px-1.5">{trainee.totals.paper3Secured}</td>
            <td className="py-4 px-1.5">{trainee.totals.practicalMax}</td>
            <td className="py-4 px-1.5">{trainee.totals.practicalSecured}</td>
            <td className="py-4 px-1.5">{trainee.totals.totalMax}</td>
            <td className="py-4 px-1.5">{trainee.totals.totalSecured}</td>
          </tr>
        </tbody>
        </table>
      </div>
    </div>
  );
};
