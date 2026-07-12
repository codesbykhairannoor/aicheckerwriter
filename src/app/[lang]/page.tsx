import { getDictionary, Locale } from "../dictionaries";
import ClientPage from "./ClientPage";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dict = getDictionary(lang);

  return <ClientPage lang={lang} dict={dict} />;
}
