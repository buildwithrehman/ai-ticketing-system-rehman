"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateTicket } from "@/lib/utils";
import { AIClassification } from "@/types/ticket";
import SubmitFormUI from "@/components/stitch/SubmitFormUI";

export default function SubmitTicketPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    urgency: "",
    description: "",
    attachment: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  
  // AI Analysis Results
  const [classification, setClassification] = useState<AIClassification | null>(null);
  const [duplicateCheck, setDuplicateCheck] = useState<{ isDuplicate: boolean; score: number } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear errors when user types
    if (errors.length > 0) setErrors([]);
  };

  const handleFileChange = (file: File | null) => {
    setFormData((prev) => ({ ...prev, attachment: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validation
    const validation = validateTicket(formData.title, formData.description);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors([]);
    setIsSubmitting(true);

    try {
      // 2. Call API
      const response = await fetch('/api/tickets/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit ticket');
      }
      
      // 3. Success!
      setTicketId(data.ticket_id);
      setClassification(data.classification);
      setDuplicateCheck(data.duplicate_check);
      setSubmitSuccess(true);
      
      // 4. Redirect after delay
      setTimeout(() => {
        router.push("/dashboard");
      }, 5000); // 5 seconds to read the analysis
      
    } catch (error: any) {
      console.error("Submission error:", error);
      setErrors([error.message || "An unexpected error occurred. Please try again."]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SubmitFormUI 
      formData={formData}
      isSubmitting={isSubmitting}
      submitSuccess={submitSuccess}
      ticketId={ticketId}
      errors={errors}
      classification={classification}
      duplicateCheck={duplicateCheck}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
}
