import About from "@/components/homePage/About";
import Contact from "@/components/homePage/Contact";
import Education from "@/components/homePage/Education";
import Hero from "@/components/homePage/Hero";
import Projects from "@/components/homePage/Project";
import Skills from "@/components/homePage/Skills";


export default async function Home () {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
 <div className="min-h-screen">
 <Hero/>
 <About/>
 <Skills/>
 <Education/>
 <Projects/>
 <Contact/>
 </div>
  );
}
