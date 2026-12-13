import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  About,
  Academy,
  Audience,
  Blog,
  Book,
  Hero,
  Newsletter,
  Tools,
  Trainings,
  Trust,
} from "@/components/home/HomeSections";
import { getAcademy, getHome, getToolsContent } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getHome(lang);
  return { title: { absolute: meta.title }, description: meta.description };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const home = getHome(lang);
  const academy = getAcademy(lang);
  const p = { home, lang };

  return (
    <>
      <Hero {...p} />
      <About {...p} />
      <Tools {...p} tools={getToolsContent(lang)} />
      <Audience {...p} />
      <Academy {...p} academy={academy} />
      <Trainings {...p} />
      <Book {...p} />
      <Trust {...p} />
      <Blog {...p} />
      <Newsletter {...p} />
    </>
  );
}
