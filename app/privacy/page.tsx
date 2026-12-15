import Legal from "../Legal";

export const metadata = {
  title: "Политика конфиденциальности",
  description: "Политика конфиденциальности · ООО «Техкаталист»",
  alternates: { canonical: "https://techcatalyst.ru/privacy" },
};

export default function Page() {
  return <Legal section="privacy" />;
}
