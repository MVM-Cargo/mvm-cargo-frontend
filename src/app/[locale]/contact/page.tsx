import ContactView from "@/src/components/ContactView";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const serviceParam = params.service;
  const initialService = Array.isArray(serviceParam) ? (serviceParam[0] ?? "") : (serviceParam ?? "");

  return <ContactView initialService={initialService} />;
}
