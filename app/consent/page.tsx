import Legal from "../Legal";

export const metadata = {
  title: "Согласие на обработку персональных данных",
  description: "Согласие на обработку персональных данных · ООО «Техкаталист»",
  alternates: { canonical: "https://techcatalyst.ru/consent" },
};

export default function Page() {
  return <Legal section="consent" />;
}
