import Legal from "../Legal";

export const metadata = {
  title: "Правила доступа к персональным данным",
  description: "Правила доступа к персональным данным · ООО «Техкаталист»",
  alternates: { canonical: "https://techcatalyst.ru/access" },
};

export default function Page() {
  return <Legal section="access" />;
}
