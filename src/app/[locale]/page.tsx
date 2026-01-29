import { redirect } from "next/navigation";

export default async function LocaleIndex(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params; // ✅ unwrap
  redirect(`/${locale}/admin`);
}
