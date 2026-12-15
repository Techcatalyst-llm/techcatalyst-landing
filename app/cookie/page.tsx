import Legal from "../Legal";

export const metadata = {
  title: "Политика cookie",
  description: "Политика cookie · ООО «Техкаталист»",
  alternates: { canonical: "https://techcatalyst.ru/cookie" },
};

export default function Page() {
  return <Legal section="cookie" />;
}
