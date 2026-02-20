import { ClientDetails } from "@/components/client/client-details";

export default async function Page({
  params,
}: {
  params: { clientId: string };
}) {
  const { clientId: id } = await params;

  return (
    <div className="p-10">
      <ClientDetails clientId={id} />
    </div>
  );
}
