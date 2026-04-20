type ActiveTab = "clients" | "projets" | "factures";

interface DashboardMockupProps {
  activeTab?: ActiveTab;
}

const clients = [
  {
    name: "Agence Lumière",
    project: "Site vitrine",
    status: "Actif",
    amount: "2 400 €",
  },
  {
    name: "Startup Nexus",
    project: "App mobile",
    status: "En cours",
    amount: "5 800 €",
  },
  {
    name: "Studio Pixel",
    project: "Refonte UI",
    status: "Actif",
    amount: "1 200 €",
  },
  {
    name: "Consulted SA",
    project: "Dashboard",
    status: "Terminé",
    amount: "3 600 €",
  },
];

const projects = [
  {
    name: "Site vitrine Lumière",
    progress: 85,
    due: "28 avr.",
    client: "Agence Lumière",
  },
  {
    name: "App mobile Nexus",
    progress: 42,
    due: "15 mai",
    client: "Startup Nexus",
  },
  {
    name: "Refonte UI Pixel",
    progress: 60,
    due: "5 mai",
    client: "Studio Pixel",
  },
  {
    name: "Dashboard Consulted",
    progress: 100,
    due: "Livré",
    client: "Consulted SA",
  },
];

const invoices = [
  {
    ref: "FAC-0041",
    client: "Agence Lumière",
    amount: "2 400 €",
    status: "Payée",
    date: "12 avr.",
  },
  {
    ref: "FAC-0040",
    client: "Startup Nexus",
    amount: "2 900 €",
    status: "En attente",
    date: "8 avr.",
  },
  {
    ref: "FAC-0039",
    client: "Studio Pixel",
    amount: "600 €",
    status: "Payée",
    date: "2 avr.",
  },
  {
    ref: "FAC-0038",
    client: "Consulted SA",
    amount: "3 600 €",
    status: "Payée",
    date: "28 mars",
  },
];

const statusColor: Record<string, string> = {
  Actif: "bg-emerald-100 text-emerald-700",
  "En cours": "bg-blue-100 text-blue-700",
  Terminé: "bg-gray-100 text-gray-600",
  Payée: "bg-emerald-100 text-emerald-700",
  "En attente": "bg-amber-100 text-amber-700",
};

export default function DashboardMockup({
  activeTab = "clients",
}: DashboardMockupProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white text-xs select-none">
      {/* Top bar */}
      <div className="bg-gray-900 px-4 py-2.5 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-3 text-gray-400 text-[11px] font-medium tracking-wide">
          ClientFlow — Tableau de bord
        </span>
      </div>

      <div className="flex" style={{ minHeight: 320 }}>
        {/* Sidebar */}
        <aside className="bg-gray-50 border-r border-gray-200 w-32 flex-shrink-0 pt-4 pb-2 flex flex-col gap-0.5">
          {[
            { id: "dashboard", label: "Vue d'ensemble" },
            { id: "clients", label: "Clients" },
            { id: "projets", label: "Projets" },
            { id: "factures", label: "Factures" },
          ].map((item) => (
            <div
              key={item.id}
              className={`px-3 py-2 rounded-md mx-1.5 font-medium transition-colors ${
                item.id === activeTab
                  ? "bg-indigo-600 text-white"
                  : item.id === "dashboard"
                    ? "text-gray-700 bg-white shadow-sm border border-gray-200"
                    : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {item.label}
            </div>
          ))}
        </aside>

        {/* Main content */}
        <div className="flex-1 p-4 overflow-hidden">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              {
                label: "Revenus",
                value: "12 400 €",
                delta: "+18%",
                highlight: activeTab === "factures",
              },
              {
                label: "Clients actifs",
                value: "8",
                delta: "+2",
                highlight: activeTab === "clients",
              },
              {
                label: "Projets en cours",
                value: "5",
                delta: "3 actifs",
                highlight: activeTab === "projets",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-xl p-3 border transition-all ${
                  stat.highlight
                    ? "border-indigo-400 bg-indigo-50 shadow-sm"
                    : "border-gray-200 bg-white"
                }`}
              >
                <p className="text-gray-500 text-[10px] uppercase tracking-wide font-medium mb-1">
                  {stat.label}
                </p>
                <p className="font-bold text-gray-900 text-sm">{stat.value}</p>
                <p className="text-emerald-600 text-[10px] font-medium mt-0.5">
                  {stat.delta}
                </p>
              </div>
            ))}
          </div>

          {/* Table */}
          {activeTab === "clients" && (
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Clients récents
              </p>
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-[10px] uppercase">
                    <tr>
                      <th className="px-3 py-2">Client</th>
                      <th className="px-3 py-2">Projet</th>
                      <th className="px-3 py-2">Statut</th>
                      <th className="px-3 py-2 text-right">Montant</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((c, i) => (
                      <tr key={i} className="border-t border-gray-100">
                        <td className="px-3 py-2 font-medium text-gray-800">
                          {c.name}
                        </td>
                        <td className="px-3 py-2 text-gray-500">{c.project}</td>
                        <td className="px-3 py-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColor[c.status]}`}
                          >
                            {c.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right font-medium text-gray-800">
                          {c.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "projets" && (
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Projets en cours
              </p>
              <div className="space-y-2">
                {projects.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2.5"
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-medium text-gray-800">
                        {p.name}
                      </span>
                      <span className="text-gray-400 text-[10px]">
                        Échéance : {p.due}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-indigo-500 rounded-full h-1.5 transition-all"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-gray-400 text-[10px]">
                        {p.client}
                      </span>
                      <span className="text-indigo-600 text-[10px] font-medium">
                        {p.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "factures" && (
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Factures récentes
              </p>
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-[10px] uppercase">
                    <tr>
                      <th className="px-3 py-2">Réf.</th>
                      <th className="px-3 py-2">Client</th>
                      <th className="px-3 py-2">Montant</th>
                      <th className="px-3 py-2">Statut</th>
                      <th className="px-3 py-2 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv, i) => (
                      <tr key={i} className="border-t border-gray-100">
                        <td className="px-3 py-2 font-mono text-gray-500">
                          {inv.ref}
                        </td>
                        <td className="px-3 py-2 font-medium text-gray-800">
                          {inv.client}
                        </td>
                        <td className="px-3 py-2 font-medium text-gray-800">
                          {inv.amount}
                        </td>
                        <td className="px-3 py-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColor[inv.status]}`}
                          >
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right text-gray-500">
                          {inv.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
