import About from "@/components/homePage/About";
import Contact from "@/components/homePage/Contact";
import Education from "@/components/homePage/Education";
import Hero from "@/components/homePage/Hero";
import Projects from "@/components/homePage/Project";
import Skills from "@/components/homePage/Skills";


export default function Home() {
  return (
 <div>
 <Hero/>
 <About/>
 <Skills/>
 <Education/>
 <Projects/>
 <Contact/>
 </div>
  );
}
