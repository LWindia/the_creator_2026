"use client"
import dynamic from "next/dynamic";
// import Image from "next/image";
// import {Demo} from "../components/customComponents/Hero/IndiaMap"
import TechStack from "@/components/customComponents/Technology/Technology";
import Hero2 from "@/components/customComponents/Hero/Hero2";

const Mentor = dynamic(() => import("@/components/customComponents/Mentor/Mentor"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const MentorScroll = dynamic(
  () => import("@/components/customComponents/Mentor/mentorScroll").then((mod) => mod.MentorScroll),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const Community = dynamic(() => import("@/components/customComponents/Community/Community"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const TopLeaders = dynamic(
  () => import("@/components/customComponents/TopLeaders/TopLeaders").then((mod) => mod.TopLeaders),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const Projets = dynamic(() => import("@/components/customComponents/Projects/Project"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const Map = dynamic(() => import("@/components/customComponents/Map/Map"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const BentoGallery = dynamic(() => import("@/components/customComponents/Gallery/Gallery"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const Timeline = dynamic(() => import("@/components/customComponents/TimeLine/TimeLine"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const JazbaaTimeLine = dynamic(
  () => import("@/components/customComponents/JazbaaTimeLine/JazbaaTimeLine").then((mod) => mod.JazbaaTimeLine),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const LeftRightAlumniCarousel = dynamic(
  () => import("@/components/customComponents/CompaniesCarousel/CompaniesCarousel").then((mod) => mod.LeftRightAlumniCarousel),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const VideoTestimonials = dynamic(
  () => import("@/components/customComponents/Testimonials/VideoTestimonials"),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const ImageTestimonials = dynamic(
  () => import("@/components/customComponents/Testimonials/TestimonialsImage"),
  { ssr: false, loading: () => <div className="min-h-[120px]" /> }
);
const FeatureGrid = dynamic(() => import("@/components/customComponents/Tedx/Feature"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const Query = dynamic(() => import("@/components/customComponents/Query/Query"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const MediaSection = dynamic(() => import("@/components/customComponents/Media/Media"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
const SupportContact = dynamic(() => import("@/components/customComponents/Support/Support"), {
  ssr: false,
  loading: () => <div className="min-h-[120px]" />,
});
// import Timeline from "@/components/customComponents/levels/LearningPath/TimeLine";
export default function Home() {
  return (
    <div >
{/* <Hero></Hero> */}

<Hero2></Hero2>
<TechStack/>
<Mentor/>
<MentorScroll/>
<Community/>
<TopLeaders/>
<Projets/>
<Map/>
{/* <Gallery/> */}
<BentoGallery/>
<Timeline/>
{/* <JazbaaStartupPlatform/> */}

{/* <OutComeGallary/> */}
{/* <InvestorCarousel/> */}
<JazbaaTimeLine/>
<LeftRightAlumniCarousel/>
<VideoTestimonials/>

<ImageTestimonials/>
<FeatureGrid/>
<Query/>
<MediaSection/>

{/* <Timeline /> */}










<div>



{/* <InitPlacement/> */}
</div>
{/* <FactAndFiqure/> */}

{/* <Blogs/> */}

{/* <Tedx/> */}
{/* <Tedx2></Tedx2> */}
{/* FeatureGrid is TedX */}






{/* <Mentor2/> */}



<SupportContact/>
    </div>
  );
}
