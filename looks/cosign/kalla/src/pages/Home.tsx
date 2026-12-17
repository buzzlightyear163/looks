import { Frame } from "../components/primitives";
import { Header } from "../components/Header";
import { Features, Hero, How, Stats, Why } from "../sections/Hero";
import { Cta, Faq, Footer, Security, Sessions, Signatures, Tiers } from "../sections/Rest";
import { useEffect } from "react";
import { SITE } from "../data/site";

export function Home() {
  useEffect(() => {
    document.title = SITE.title;
  }, []);
  return (
    <Frame>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <How />
        <Why />
        <Signatures />
        <Sessions />
        <Security />
        <Tiers />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </Frame>
  );
}
