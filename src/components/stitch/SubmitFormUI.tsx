import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Upload,
  Sparkles,
  AlertCircle,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  Clock,
  Ticket as TicketIcon
} from "lucide-react";
import { AIClassification } from "@/types/ticket";
import { cn } from "@/lib/utils";

export interface SubmitFormUIProps {
  formData: {
    title: string;
    category: string;
    urgency: string;
    description: string;
    attachment: File | null;
  };
  isSubmitting: boolean;
  submitSuccess: boolean;
  ticketId: string | null;
  errors: string[];
  classification: AIClassification | null;
  duplicateCheck: { isDuplicate: boolean; score: number } | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onFileChange: (file: File | null) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SubmitFormUI({
  formData,
  isSubmitting,
  submitSuccess,
  ticketId,
  errors,
  classification,
  duplicateCheck,
  onChange,
  onFileChange,
  onSubmit
}: SubmitFormUIProps) {

  // Success Overlay
  if (submitSuccess) {
    return (
      <main className="min-h-screen w-full bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-6 relative overflow-hidden">
        {/* Confetti/Success background decoration could go here */}
        
        <div className="w-full max-w-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500 border border-green-100 relative z-10">
          <div className="h-3 w-full bg-[#22c55e]"></div>
          <div className="p-12 flex flex-col items-center text-center">
            
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
               <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">Ticket Submitted Successfully!</h2>
            <p className="text-gray-500 text-lg mb-8">
              Your ticket has been received and analyzed.
            </p>

            <div className="w-full bg-gray-50 rounded-2xl border border-gray-100 p-6 mb-8 text-left space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-sm font-medium text-gray-500">Ticket ID</span>
                <span className="font-mono text-lg font-bold text-gray-900">{ticketId}</span>
              </div>
              
               {/* AI Analysis Preview */}
               <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#7C3AED] uppercase tracking-wider mb-2">
                    <Sparkles className="h-4 w-4" />
                    AI Analysis Result
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <span className="text-xs text-gray-500 block mb-1">Category</span>
                        <span className="font-medium text-gray-900 bg-white px-2 py-1 rounded border border-gray-200 inline-block">
                           {classification?.category}
                        </span>
                     </div>
                     <div>
                        <span className="text-xs text-gray-500 block mb-1">Priority</span>
                        <span className={cn(
                           "font-medium px-2 py-1 rounded border inline-block",
                           classification?.priority === 'High' ? "bg-red-50 text-red-700 border-red-100" :
                           classification?.priority === 'Medium' ? "bg-yellow-50 text-yellow-700 border-yellow-100" :
                           "bg-green-50 text-green-700 border-green-100"
                        )}>
                           {classification?.priority}
                        </span>
                     </div>
                  </div>
                  
                  {duplicateCheck?.score && duplicateCheck.score > 50 && (
                     <div className="mt-2 text-xs text-orange-600 bg-orange-50 p-2 rounded border border-orange-100 flex items-center gap-2">
                        <AlertCircle className="w-3 h-3" />
                        Potential duplicate detected ({duplicateCheck.score}%)
                     </div>
                  )}
               </div>
            </div>

            <p className="text-gray-400 animate-pulse text-sm">
              Redirecting to dashboard...
            </p>

          </div>
        </div>
      </main>
    );
  }

  // Main Form
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-purple-50 to-white py-12 px-6 font-sans">
      <div className="max-w-[900px] mx-auto bg-white rounded-[24px] shadow-2xl border border-white/50 relative overflow-hidden">
        
        {/* Card Header */}
        <div className="pt-12 px-12 pb-8 text-center border-b border-gray-50">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-[#7C3AED] text-sm font-medium rounded-full mb-6">
            🎫 New Ticket
          </div>
          <h1 className="text-[36px] font-bold text-gray-900 mb-2 tracking-tight">
            Submit Your Issue
          </h1>
          <p className="text-[18px] text-gray-500 max-w-lg mx-auto leading-relaxed">
            Provide details and let our AI handle classification, prioritization, and routing for you.
          </p>
        </div>

        {/* Form Content */}
        <div className="p-12">
          
          {errors.length > 0 && (
            <div className="mb-8 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
              <div className="text-sm">
                <p className="font-semibold mb-1">Please correct the following errors:</p>
                <ul className="list-disc list-inside">
                  {errors.map((err, index) => (
                    <li key={index}>{err}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-8">
            
            {/* 1. Issue Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-semibold text-gray-900">
                Issue Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., VPN connection failing"
                value={formData.title}
                onChange={onChange}
                required
                className="h-[56px] rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white text-lg focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Row: Category & Urgency */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 2. Category */}
              <div className="space-y-2">
                <Label htmlFor="category" className="text-base font-semibold text-gray-900">
                  Category (Optional)
                </Label>
                <div className="relative">
                   <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500">
                      
                   </div>
                   <Select
                     id="category"
                     value={formData.category}
                     onChange={onChange}
                     className="h-[56px] w-full rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white text-base focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] transition-all appearance-none px-4"
                   >
                     <option value="">Let AI decide</option>
                     <option value="network">Network</option>
                     <option value="security">Security</option>
                     <option value="hardware">Hardware</option>
                     <option value="application">Application</option>
                   </Select>
                </div>
              </div>

              {/* 3. Urgency */}
              <div className="space-y-2">
                <Label htmlFor="urgency" className="text-base font-semibold text-gray-900">
                  Urgency (Optional)
                </Label>
                <Select
                  id="urgency"
                  value={formData.urgency}
                  onChange={onChange}
                  className="h-[56px] w-full rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white text-base focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] transition-all px-4"
                >
                  <option value="">Let AI decide</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </div>
            </div>

            {/* 4. Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-semibold text-gray-900">
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Please describe the issue in detail..."
                value={formData.description}
                onChange={onChange}
                required
                className="min-h-[160px] rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white text-base focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] transition-all resize-y placeholder:text-gray-400 p-4"
              />
              <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-2">
                <span className="text-lg">ℹ️</span> Detailed descriptions help our AI categorize accurately
              </p>
            </div>

            {/* 5. Attachment */}
            <div className="space-y-2">
              <Label htmlFor="attachment" className="text-base font-semibold text-gray-900">
                Attachment (Optional)
              </Label>
              <div className="h-[160px] border-2 border-dashed border-purple-200 rounded-xl bg-purple-50/30 hover:bg-purple-50/70 transition-colors flex flex-col items-center justify-center cursor-pointer group relative">
                 <input 
                    type="file" 
                    id="attachment" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        onFileChange(e.target.files[0]);
                      }
                    }}
                 />
                 <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-gray-400 group-hover:text-[#7C3AED]" />
                 </div>
                 {formData.attachment ? (
                    <div className="text-center">
                       <p className="text-[#7C3AED] font-medium">{formData.attachment.name}</p>
                       <p className="text-sm text-gray-500">{(formData.attachment.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                 ) : (
                    <div className="text-center">
                       <p className="text-gray-600 font-medium mb-1">Drag & drop or click to upload</p>
                       <p className="text-sm text-gray-400">PDF, PNG, JPG up to 10MB</p>
                    </div>
                 )}
              </div>
            </div>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-[64px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#6D28D9] hover:to-[#5B21B6] text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                  Analyzing Ticket...
                </>
              ) : (
                "Submit Ticket ✨"
              )}
            </Button>

          </form>
        </div>
      </div>
    </main>
  );
}
