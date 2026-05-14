import type { Medication } from "@/types";

interface Props {
  medication: Medication;
}

export function MedicationCard({ medication }: Props) {
  return (
    <div className="group flex items-start gap-3 border border-gray-100 rounded-xl p-3.5 bg-gray-50 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-150 cursor-default">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.414 2.798H4.213c-1.444 0-2.414-1.798-1.414-2.798L4.2 15.3" />
        </svg>
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">{medication.name}</p>
        <p className="text-xs text-gray-500 mt-0.5">{medication.dosage}</p>
        <span className="inline-block mt-1 text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
          {medication.frequency}
        </span>
      </div>
    </div>
  );
}
