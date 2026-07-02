import React from 'react';
import { Project, Service, Client, Skill, Experience } from "@/types";

// Original portfolio components (Server-compatible)
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ExperienceComponent from "@/components/Experience";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Client-only interactive components (wrapped in a Client Component)
import ClientProviders from "@/components/ClientProviders";

// --- Server-Side Data Fetching for SEO ---
async function fetchAPI<T>(endpoint: string): Promise<T[]> {
  try {
    const res = await fetch(`http://localhost:5001/api/${endpoint}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
    return res.json();
  } catch (error) {
    console.error(`Fetch Error [${endpoint}]:`, error);
    return [];
  }
}

export default async function Home() {
  const [services, projects, clients, skills, experience] = await Promise.all([
    fetchAPI<Service>("services"),
    fetchAPI<Project>("projects"),
    fetchAPI<Client>("clients"),
    fetchAPI<Skill>("skills"),
    fetchAPI<Experience>("experiences")
  ]);

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-navy)] text-white font-sans">
      {/* Global Interactive Layer */}
      <CustomCursor />
      <ScrollProgress />
      
      {/* All ssr:false client-only panels */}
      <ClientProviders />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills data={skills} />
        <ExperienceComponent data={experience} />
        <Services data={services} />
        <Projects data={projects} />
        <Clients data={clients} />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
