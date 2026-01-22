"use client"

import { useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import toast, { Toaster } from 'react-hot-toast'
import { Loader2, Check } from "lucide-react"
import { cn } from "@/lib/utils"

const currentYear = new Date().getFullYear();
const maxYear = currentYear + 6;

// Step 1 Schema - Personal Details
const step1Schema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  whatsappNo: z.string()
    .min(10, { message: "WhatsApp number must be 10 digits." })
    .max(10, { message: "WhatsApp number must be 10 digits." })
    .regex(/^[0-9]+$/, "Must contain only numbers"),
  emailAddress: z.string().email({
    message: "Please enter a valid email address.",
  }),
  collegeName: z.string().min(2, {
    message: "College name must be at least 2 characters.",
  }),
})

// Step 2 Schema - Academic & Program Details
const step2Schema = z.object({
  branch: z.string().min(2, {
    message: "Degree must be at least 2 characters.",
  }),
  currentSemester: z.string().refine((val) => {
    const year = parseInt(val);
    return !isNaN(year) && year >= currentYear && year <= maxYear;
  }, {
    message: `Year must be between ${currentYear} and ${maxYear}`,
  }),
  applyingFor: z.string().min(1, {
    message: "Please select what you're applying for.",
  }),
  otherSpecification: z.string().optional(),
  tentativeDates: z.string().min(1, {
    message: "Please select tentative dates.",
  }),
})

// Step 3 Schema - Reference & Queries
const step3Schema = z.object({
  referenceName: z.string().optional(),
  source: z.string().min(1, {
    message: "Please select how you found us.",
  }),
  query: z.string().optional(),
})

type Step1Values = z.infer<typeof step1Schema>
type Step2Values = z.infer<typeof step2Schema>
type Step3Values = z.infer<typeof step3Schema>

type AllFormValues = Step1Values & Step2Values & Step3Values

export function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOtherSpecification, setShowOtherSpecification] = useState(false);
  const [savedData, setSavedData] = useState<Partial<AllFormValues>>({});

  // Step 1 Form
  const step1Form = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      fullName: savedData.fullName || "",
      whatsappNo: savedData.whatsappNo || "",
      emailAddress: savedData.emailAddress || "",
      collegeName: savedData.collegeName || "",
    },
  })

  // Step 2 Form
  const step2Form = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      branch: savedData.branch || "",
      currentSemester: savedData.currentSemester || "",
      applyingFor: savedData.applyingFor || "",
      otherSpecification: savedData.otherSpecification || "",
      tentativeDates: savedData.tentativeDates || "",
    },
  })

  // Step 3 Form
  const step3Form = useForm<Step3Values>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      referenceName: savedData.referenceName || "",
      source: savedData.source || "",
      query: savedData.query || "",
    },
  })

  // Update forms when savedData changes
  const updateFormsFromSavedData = () => {
    if (savedData.fullName) step1Form.setValue("fullName", savedData.fullName);
    if (savedData.whatsappNo) step1Form.setValue("whatsappNo", savedData.whatsappNo);
    if (savedData.emailAddress) step1Form.setValue("emailAddress", savedData.emailAddress);
    if (savedData.collegeName) step1Form.setValue("collegeName", savedData.collegeName);
    if (savedData.branch) step2Form.setValue("branch", savedData.branch);
    if (savedData.currentSemester) step2Form.setValue("currentSemester", savedData.currentSemester);
    if (savedData.applyingFor) step2Form.setValue("applyingFor", savedData.applyingFor);
    if (savedData.otherSpecification) step2Form.setValue("otherSpecification", savedData.otherSpecification);
    if (savedData.tentativeDates) step2Form.setValue("tentativeDates", savedData.tentativeDates);
    if (savedData.referenceName) step3Form.setValue("referenceName", savedData.referenceName);
    if (savedData.source) step3Form.setValue("source", savedData.source);
    if (savedData.query) step3Form.setValue("query", savedData.query);
  }

  // Step 1 Submit
  async function onStep1Submit(values: Step1Values) {
    const submissionPromise = new Promise(async (resolve, reject) => {
      try {
        setIsSubmitting(true);
        const response = await fetch('/api/application/step1', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to save step 1');
        }

        setSavedData(prev => ({ ...prev, ...values }));
        resolve('Step 1 saved successfully!');
        setCurrentStep(2);
      } catch (error) {
        console.error('Step 1 error:', error);
        reject(error instanceof Error ? error.message : 'Failed to save step 1');
      } finally {
        setIsSubmitting(false);
      }
    });

    toast.promise(
      submissionPromise,
      {
        loading: 'Saving personal details...',
        success: 'Personal details saved!',
        error: (error) => error.toString(),
      },
      {
        position: 'top-center',
        duration: 3000,
      }
    );
  }

  // Step 2 Submit
  async function onStep2Submit(values: Step2Values) {
    const submissionPromise = new Promise(async (resolve, reject) => {
      try {
        setIsSubmitting(true);
        const response = await fetch('/api/application/step2', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...values,
            emailAddress: savedData.emailAddress, // Include email to find the row
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to save step 2');
        }

        setSavedData(prev => ({ ...prev, ...values }));
        resolve('Step 2 saved successfully!');
        setCurrentStep(3);
      } catch (error) {
        console.error('Step 2 error:', error);
        reject(error instanceof Error ? error.message : 'Failed to save step 2');
      } finally {
        setIsSubmitting(false);
      }
    });

    toast.promise(
      submissionPromise,
      {
        loading: 'Saving academic details...',
        success: 'Academic details saved!',
        error: (error) => error.toString(),
      },
      {
        position: 'top-center',
        duration: 3000,
      }
    );
  }

  // Step 3 Submit
  async function onStep3Submit(values: Step3Values) {
    const submissionPromise = new Promise(async (resolve, reject) => {
      try {
        setIsSubmitting(true);
        const response = await fetch('/api/application/step3', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...values,
            emailAddress: savedData.emailAddress, // Include email to find the row
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to submit application');
        }

        // Reset all forms and state
        step1Form.reset();
        step2Form.reset();
        step3Form.reset();
        setSavedData({});
        setCurrentStep(1);
        setShowOtherSpecification(false);
        resolve('Application submitted successfully!');
      } catch (error) {
        console.error('Step 3 error:', error);
        reject(error instanceof Error ? error.message : 'Failed to submit application');
      } finally {
        setIsSubmitting(false);
      }
    });

    toast.promise(
      submissionPromise,
      {
        loading: 'Submitting application...',
        success: 'Application submitted successfully!',
        error: (error) => error.toString(),
      },
      {
        position: 'top-center',
        duration: 4000,
      }
    );
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }

  // Progress Indicator Component
  const ProgressIndicator = () => {
    const steps = [
      { number: 1, title: "Personal Details" },
      { number: 2, title: "Academic & Program Details" },
      { number: 3, title: "Reference & Queries" },
    ];

    return (
      <div className="flex items-center justify-center mb-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                  currentStep > step.number
                    ? "bg-green-500 text-white"
                    : currentStep === step.number
                    ? "bg-red-600 text-white"
                    : "bg-gray-300 text-gray-600"
                )}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={cn(
                  "mt-2 text-xs font-medium transition-colors duration-300",
                  currentStep >= step.number
                    ? "text-red-600"
                    : "text-gray-500"
                )}
              >
                {step.title}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-16 md:w-24 h-0.5 mx-2 md:mx-4 transition-colors duration-300",
                  currentStep > step.number
                    ? "bg-green-500"
                    : "bg-gray-300"
                )}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 bg-white min-h-screen">
      <Toaster position="top-center" reverseOrder={false} />
      
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">Summer Application Form</h1>
        <p className="text-sm text-gray-600">
          BECOME A PART OF ONE & ONLY RESEARCH BASED THE SUMMER PROGRAM OF INDIA
        </p>
      </div>

      <ProgressIndicator />

      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
        {/* Step 1: Personal Details */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Personal Details</h2>
            <p className="text-sm text-gray-600 mb-6">
              Please provide your basic identity and contact information
            </p>

            <Form {...step1Form}>
              <form onSubmit={step1Form.handleSubmit(onStep1Submit)} className="space-y-4">
                <FormField
                  control={step1Form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your full name" 
                          {...field} 
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="whatsappNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your WhatsApp number" 
                          {...field} 
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="emailAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Enter your email address" 
                          {...field} 
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="collegeName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>College Name *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your college name"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>Saving...</span>
                      </div>
                    ) : (
                      "Next Step"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        )}

        {/* Step 2: Academic & Program Details */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Academic & Program Details</h2>
            <p className="text-sm text-gray-600 mb-6">
              Please provide your education background and training preferences
            </p>

            <Form {...step2Form}>
              <form onSubmit={step2Form.handleSubmit(onStep2Submit)} className="space-y-4">
                <FormField
                  control={step2Form.control}
                  name="branch"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Degree *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your degree (e.g., B.Tech, MCA)"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step2Form.control}
                  name="currentSemester"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year of Passing Out *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder={`Enter your passing year (${currentYear}-${maxYear})`}
                          {...field}
                          min={currentYear}
                          max={maxYear}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step2Form.control}
                  name="applyingFor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Applying For *</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          setShowOtherSpecification(value === "others");
                          if (value !== "others") {
                            step2Form.setValue("otherSpecification", "");
                          }
                        }}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select program" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="clouddevops">Cloud & DevOps Automation</SelectItem>
                          <SelectItem value="aigenaiops">AI Platform Engineering & Generative AIOps</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {showOtherSpecification && (
                  <FormField
                    control={step2Form.control}
                    name="otherSpecification"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Please Specify *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your program specification"
                            {...field}
                            disabled={isSubmitting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={step2Form.control}
                  name="tentativeDates"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tentative Training Dates *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select dates" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="may2026">May 2026</SelectItem>
                          <SelectItem value="june2026">June 2026</SelectItem>
                          <SelectItem value="july2026">July 2026</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={isSubmitting}
                  >
                    Previous
                  </Button>
                  <Button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>Saving...</span>
                      </div>
                    ) : (
                      "Next Step"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        )}

        {/* Step 3: Reference & Queries */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Reference & Queries</h2>
            <p className="text-sm text-gray-600 mb-6">
              Please provide any additional information or queries
            </p>

            <Form {...step3Form}>
              <form onSubmit={step3Form.handleSubmit(onStep3Submit)} className="space-y-4">
                <FormField
                  control={step3Form.control}
                  name="referenceName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Reference Name (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter reference name (optional)"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step3Form.control}
                  name="source"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>From Where Did You Get to Know About Us? *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select source" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="youtube">YouTube</SelectItem>
                          <SelectItem value="facebook">Facebook</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="friend">Friend</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step3Form.control}
                  name="query"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Any Query (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Type your query here (optional)"
                          className="resize-none"
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={isSubmitting}
                  >
                    Previous
                  </Button>
                  <Button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        )}
      </div>

      {/* Contact Information */}
      <p className="text-sm text-center mt-6 text-gray-600">
        Note: In case of any query or issue feel free to connect with us on{" "}
        <span className="font-bold">+9193510 09002</span> or email us at{" "}
        <span className="text-red-600">Preeti@lwindia.com</span>
      </p>
    </div>
  )
}

export default ApplicationForm;
