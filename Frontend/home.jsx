import { Hero } from "../components/home/Hero";
import { CategoryBento } from "../components/home/CategoryBento";
import { ColourStudy } from "../components/home/ColourStudy";
import { Featured, Story, SydneyCap } from "../components/home/HomeSections";
import { Marquee } from "../components/site/Marquee";

export default function Home() {
  return (
    <main data-testid="home-page">
      <Hero />
      <Marquee />
      <CategoryBento />
      <ColourStudy />
      <Featured />
      <Story />
      <SydneyCap />
      <Marquee dark />
    </main>
  );
}
