import { ClientList } from "@/components/client/clients-list";

export default function ClientsPage() {
  return (
    <div className="flex flex-col gap-8 p-10">
      <Header />

      <div>
        <ClientList />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex  sm:flex-row sm:items-center justify-between  border-b pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold tracking-tight">
          Lista wszystkich użytkowników
        </h1>
        <p className="text-muted-foreground">
          Sprawdzaj kto korzysta z aplikacji
        </p>
      </div>
    </div>
  );
}
