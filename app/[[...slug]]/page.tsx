import StudioPage, { generateMetadata as studioMetadata, generateStaticParams as studioParams } from "@/app/[locale]/[[...slug]]/page";

type Props = { params: { slug?: string[] } };

export const dynamicParams = true;

export function generateStaticParams() {
  return studioParams().filter(({ locale, slug }) => locale === "tr" && slug[0] !== "contact")
    .map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  return studioMetadata({ params: { ...params, locale: "tr" } });
}

export default function Page({ params }: Props) {
  return <StudioPage params={{ ...params, locale: "tr" }} />;
}
