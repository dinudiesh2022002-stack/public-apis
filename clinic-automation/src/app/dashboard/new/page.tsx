import { StaffInquiryForm } from "@/components/StaffInquiryForm";

export const metadata = { title: "Add enquiry" };

export default function NewInquiryPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">Add a phone or walk-in enquiry</h1>
      <p className="mt-1 text-sm text-muted">Keep every request in one place, however it arrives.</p>
      <div className="mt-6"><StaffInquiryForm /></div>
    </div>
  );
}
