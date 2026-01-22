import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { data } from './data';
import { Project } from './types';
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";
import { MdCircle } from "react-icons/md";
import { Inter,Khand,Poppins } from 'next/font/google'
import Link from 'next/link';
import { Input } from "@/components/ui/input";
import toast, { Toaster } from 'react-hot-toast';
const poppins = Poppins({
   subsets: ['latin'],
   weight: ['400']
})
const khandFont = Khand({
  subsets: ['latin'],
  weight: ['700']
})

// Brochure URLs: 101 - Cloud & DevOps, 106 - AI Platform (Google Drive direct download)
const BROCHURE_URLS: Record<string, { url: string; filename: string }> = {
  ": LW-PSI-SP-101": {
    url: "https://drive.google.com/uc?export=download&id=1Rq0f3p2PS1RcMPPQrQ0zsOLJruSPuh7j",
    filename: "Cloud-DevOps-Automation-Brochure.pdf",
  },
  ": LW-PSI-SP-106": {
    url: "https://drive.google.com/uc?export=download&id=1QVbAce0kyX33a-UMcutWWlLXnHthRB-4",
    filename: "AI-Platform-Engineering-Generative-AIOps-Brochure.pdf",
  },
};

export default function Projects(): JSX.Element {
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [activeProjectTitle, setActiveProjectTitle] = useState<string | null>(null);
  const [activeProjectCode, setActiveProjectCode] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);
  const [brochureForm, setBrochureForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    query: '',
  });

  useEffect(() => {
    setIsLoading(false);

    const handleScroll = () => {
      projectRefs.current.forEach((ref) => {
        if (!ref) return;

        const rect = ref.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.75;

        if (isInView) {
          ref.style.opacity = '1';
          ref.style.transform = 'translateY(0)';
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); 

  const validateBrochureForm = () => {
    if (!brochureForm.fullName.trim()) {
      toast.error("Please enter your full name");
      return false;
    }
    if (!brochureForm.college.trim()) {
      toast.error("Please enter your college name");
      return false;
    }
    if (!brochureForm.email.trim() || !/\S+@\S+\.\S+/.test(brochureForm.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (!brochureForm.phone.trim() || !/^\d{10}$/.test(brochureForm.phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return false;
    }
    if (!brochureForm.query.trim()) {
      toast.error("Please enter your query");
      return false;
    }
    return true;
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateBrochureForm() || !activeProjectTitle) return;
    setIsSubmitting(true);
    setDownloadReady(false);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          ...brochureForm, 
          course: activeProjectTitle 
        }),
      });
      
      if (response.ok) {
        setDownloadReady(true);
        // Auto-download the correct brochure for 101 or 106
        if (activeProjectCode) {
          const brochure = BROCHURE_URLS[activeProjectCode];
          if (brochure) {
            const link = document.createElement("a");
            link.href = brochure.url;
            link.download = brochure.filename;
            link.click();
          }
        }
      } else {
        toast.error("Failed to submit. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openBrochureModal = (title: string, projectCode: string) => {
    setActiveProjectTitle(title);
    setActiveProjectCode(projectCode);
    setIsBrochureOpen(true);
    setDownloadReady(false);
  };

  const closeBrochureModal = () => {
    setIsBrochureOpen(false);
    setActiveProjectCode(null);
    setDownloadReady(false);
    setBrochureForm({
      fullName: '',
      email: '',
      phone: '',
      college: '',
      query: '',
    });
  };

  const renderBrochureModal = () => {
    if (!isBrochureOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6 relative">
          <button
            className="absolute top-3 right-3 text-gray-500 hover:text-black"
            onClick={closeBrochureModal}
          >
            ✕
          </button>
          <h3 className="text-xl font-bold text-[#ff0000] mb-2">Download Brochure</h3>
          <p className="text-sm text-gray-700 mb-4">
            Fill the form to receive the brochure.
          </p>
          <form className="space-y-3" onSubmit={handleBrochureSubmit}>
            <Input
              name="fullName"
              placeholder="Full Name"
              value={brochureForm.fullName}
              onChange={(e) => setBrochureForm({ ...brochureForm, fullName: e.target.value })}
              disabled={isSubmitting}
              className="bg-gray-50"
            />
            <Input
              name="email"
              type="email"
              placeholder="Email"
              value={brochureForm.email}
              onChange={(e) => setBrochureForm({ ...brochureForm, email: e.target.value })}
              disabled={isSubmitting}
              className="bg-gray-50"
            />
            <Input
              name="phone"
              type="tel"
              placeholder="Phone"
              maxLength={10}
              value={brochureForm.phone}
              onChange={(e) => setBrochureForm({ ...brochureForm, phone: e.target.value })}
              disabled={isSubmitting}
              className="bg-gray-50"
            />
            <Input
              name="college"
              placeholder="College Name"
              value={brochureForm.college}
              onChange={(e) => setBrochureForm({ ...brochureForm, college: e.target.value })}
              disabled={isSubmitting}
              className="bg-gray-50"
            />
            <Input
              name="query"
              type="text"
              placeholder="Query"
              value={brochureForm.query}
              onChange={(e) => setBrochureForm({ ...brochureForm, query: e.target.value })}
              disabled={isSubmitting}
              className="bg-gray-50 min-h-[100px]"
            />
            <Button
              type="submit"
              className="w-full bg-[#ff0000] hover:bg-[#6f6f6f] text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit & Enable Download"}
            </Button>
          </form>
          <Button
            className="w-full mt-3 bg-gray-800 text-white disabled:opacity-50"
            disabled={!downloadReady}
            onClick={() => {
              if (!downloadReady || !activeProjectCode) return;
              const brochure = BROCHURE_URLS[activeProjectCode];
              if (brochure) {
                const link = document.createElement("a");
                link.href = brochure.url;
                link.download = brochure.filename;
                link.click();
                closeBrochureModal();
              } else {
                toast.error("Brochure not found for this project.");
              }
            }}
          >
            Download Brochure PDF
          </Button>
        </div>
      </div>
    );
  };

  const renderProjectContent = (project: Project): JSX.Element => (
    <div className="mb-4 bg-[#202020]  p-6 rounded-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
      {/* Project Code Badge */}
      <div className="absolute top-0 right-0 sm:block md:hidden pb-4">
        <Badge
          variant="secondary"
          className="h-6 pt-2 pb-2 bg-[#4a4a4a] text-sm text-white border-none shrink-0"
        >
          Project {project.projectCode}
        </Badge>
      </div>

      {/* Project Code Badge for larger screens */}
      <div className="hidden md:block absolute top-0 right-0">
        <Badge
          variant="secondary"
          className="h-6 pt-2 pb-2 bg-[#4a4a4a] text-sm text-white border-none shrink-0"
        >
          Project {project.projectCode}
        </Badge>
      </div>

      {/* Project Title */}
      <h2 className="text-xl md:text-xl font-bold tracking-tight text-[#ff0000] whitespace-pre-wrap">
        {project.title}
      </h2>

      {/* Project Description */}
      <p className="text-xs pl-6 md:text-base text-white leading-relaxed">
        {project.description}
      </p>
      <div className='w-full h-[2px] mt-2 bg-white'/>

      {/* Project Sections */}
      <div className="space-y-2">
        {project.sections.map((section, idx) => (
          <div key={idx} className="text-white">
            <div className="flex space-x-3">
              <MdCircle
                className="text-[#ff0000] flex-shrink-0"
                size={8}
                style={{ marginTop: '18px' }}
              />
              <div className="flex-1">
                <h3 className="text-sm md:text-sm font-bold text-[#ff0000] mt-2">
                  {section.heading}
                </h3>
                <p className={`text-xs md:text-xs text-gray-200 leading-relaxed ${poppins.className}`}>
                  {section.content.split('|').map((item, i) => (
                    <span key={i} className="inline-block">
                      {item.trim()}
                      {i < section.content.split('|').length - 1 && (
                        <span className="mx-2 text-gray-500">|</span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex mt-4 justify-center py-0 space-x-3">
        <Button
          size="lg"
          variant="outline"
          className="border-[#ff0000] text-[#ff0000] hover:bg-[#ff0000] hover:text-white px-6"
          onClick={() => openBrochureModal(project.title, project.projectCode)}
        >
          Download Brochure
        </Button>
        <Link href="/application-form">
          <Button
            size="lg"
            className={`${data.button.className} hover:bg-[#e00000] transform transition-all duration-300 hover:scale-105 px-8 py-3  shadow-lg hover:shadow-xl`}
            aria-label={data.button.text}
          >
            {data.button.text}
          </Button>
        </Link>
      </div>
    </div>
  );

  const renderImageContent = (project: Project): JSX.Element => (
    <div className="relative w-full max-w-[400px] sticky mx-auto md:pt-24 lg:pt-24 pt-0">
      <div className="relative group">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          className={`${project.image.className} transition-transform duration-300 group-hover:scale-105 bg-white`}
          priority={project.image.priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );

  const renderProject = (project: Project, index: number): JSX.Element => {
    const isEven = index % 2 === 0;

    return (
      <div
        ref={(el) => { projectRefs.current[index] = el }}
        key={index}
        className="grid grid-cols-1 gap-8 md:grid-cols-2  md:py-6 py-1 lg:py-6 opacity-0 transform translate-y-4 transition-all duration-500 ease-out"
        style={{ 
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 0.5s ease-out, transform 0.5s ease-out'
        }}
      >
        {/* Mobile View (Image always on top) */}
        {/* todo hide this renderImage in mobile  */}
        {/* <div className="md:hidden w-full">
          {renderImageContent(project)}
        </div> */}

        {/* Desktop View (Alternating layout) */}
        {isEven ? (
          <>
            <div className="hidden md:block md:sticky md:top-0 self-start md:h-[calc(100vh-80px)] flex items-start">
              {renderImageContent(project)}
            </div>
            <div className="flex flex-col space-y-4">
              {renderProjectContent(project)}
            
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col space-y-6">
              {renderProjectContent(project)}
              {/* <div className="flex justify-center py-0">
            <Button
              size="lg"
              className={`${data.button.className} hover:bg-[#e00000] transform transition-all duration-300 hover:scale-105 px-8 py-3  shadow-lg hover:shadow-xl`}
              aria-label={data.button.text}
            >
              {data.button.text}
            </Button>
          </div> */}
            </div>
            <div className="hidden md:block md:sticky md:top-0 self-start md:h-[calc(100vh-80px)] flex items-start">
              {renderImageContent(project)}
            </div>
          </>
        )}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative bg-black">
      <Toaster position="top-center" />
      {/* Added Main Heading Section */}
      <div className="w-full text-center py-4 " id="#Projects">
        <h1 className={`text-3xl  md:text-4xl mt-4 text-[#ff0000]  ${khandFont.className}` }>Unique Summer Projects</h1>
        <p className={`text-white text-sm md:text-lg ${poppins.className}`}>Learn & Develop Unique Real-World Projects Not Available on Google, GitHub or ChatGPT</p>
      </div>

      <div className="container mx-auto max-w-6xl px-4">
        <div className="container mx-auto max-w-6xl px-4 pt-4">
          {/* Projects Section */}
          <div className="space-y-8">
            {data.projects
              .filter(project => project.projectCode === ": LW-PSI-SP-101" || project.projectCode === ": LW-PSI-SP-106")
              .map((project, index) => renderProject(project, index))}
          </div>

          {/* <div className="flex justify-center py-12">
            <Button
              size="lg"
              className={`${data.button.className} hover:bg-[#e00000] transform transition-all duration-300 hover:scale-105 px-8 py-3 rounded-full shadow-lg hover:shadow-xl`}
              aria-label={data.button.text}
            >
              {data.button.text}
            </Button>
          </div> */}
        </div>

        <style jsx global>{`
          html {
            scroll-behavior: smooth;
          }

          ::-webkit-scrollbar {
            width: 8px;
          }

          ::-webkit-scrollbar-track {
            background: #1a1a1a;
          }

          ::-webkit-scrollbar-thumb {
            background: #ff0000;
            border-radius: 4px;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: #e00000;
          }

          .project-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        `}</style>
      </div>
      {renderBrochureModal()}
    </div>
  );
}