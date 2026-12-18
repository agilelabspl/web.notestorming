import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Academy,
  Audience,
  Benefits,
  Book,
  Hero,
  ToolsTeaser,
  Trainings,
} from "@/components/home/HomeSections";
import { getCommon, getHome, getSite, getToolsContent } from "@/lib/content";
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
  const p = { home: getHome(lang), common: getCommon(lang), site: getSite(lang), lang };

  return (
    <>
      <Hero {...p} />
      <Benefits {...p} />
      <ToolsTeaser {...p} tools={getToolsContent(lang)} />
      <Academy {...p} />
      <Trainings {...p} />
      <Book {...p} />
      <Audience {...p} />
    </>
  );
}
