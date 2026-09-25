import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Testimonials } from "@/components/sections/Testimonials";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main id="main">
      <Hero dict={dict.hero} />

      <About
        index="02"
        label={dict.nav.about}
        dict={dict.about}
        name={`${dict.hero.firstName} ${dict.hero.lastName}`}
        role={dict.hero.role}
      />

      <Education index="03" label={dict.nav.education} dict={dict.education} />

      <Skills index="04" label={dict.nav.skills} dict={dict.skills} />

      <Experience index="05" label={dict.nav.experience} dict={dict.experience} />

      <Services index="06" label={dict.nav.services} dict={dict.services} />

      <Projects index="07" label={dict.nav.projects} dict={dict.projects} />

      <Achievements index="08" label={dict.nav.achievements} dict={dict.achievements} />

      <Testimonials index="09" label={dict.nav.testimonials} dict={dict.testimonials} />

      <Contact
        index="10"
        label={dict.nav.contact}
        dict={dict.contact}
        services={dict.services.items.map((s) => ({ id: s.id, name: s.name }))}
      />
    </main>
  );
}
