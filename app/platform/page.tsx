"use client";
/*
GreenMetrics - Single-file demo (React/Next.js)

Esta é uma demo pronta para Next.js + Tailwind + shadcn/ui que contém páginas simuladas
(Dashboard, Resíduos e Configurações) com dados mockados.

Como usar:
1. Crie um projeto Next.js com TypeScript e Tailwind (ou adicione Tailwind a um projeto existente).
2. Instale shadcn/ui e configure conforme documentação (opcional; aqui usamos os imports do shadcn).
3. Copie este arquivo para `src/pages/index.tsx` (ou `app/page.tsx` se estiver usando App Router).
4. Execute `npm run dev`.

Observação: os imports de shadcn assumem que você já tenha esses componentes configurados. Se não tiver,
substitua-os por componentes simples ou use os já disponíveis no seu sistema.
*/

import React, { useMemo, useState } from "react";

// Exemplo de import shadcn (assuma que já esteja configurado no seu projeto)
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Button } from "@/app/_components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/_components/ui/table";
import { Input } from "@/app/_components/ui/input";
import Logo from "../_components/ui/Logo";

// Se você não usa shadcn, troque por elementos HTML simples (div, button, table, input).

// Mock data
const MOCK_SECTORS = [
  { id: "line-a", name: "Linha A - Montagem" },
  { id: "line-b", name: "Linha B - Acabamento" },
  { id: "warehouse", name: "Armazém" },
];

const MOCK_WASTE = [
  {
    id: 1,
    sector: "Linha A - Montagem",
    type: "Metal",
    weightKg: 120,
    date: "2025-11-10",
  },
  {
    id: 2,
    sector: "Linha B - Acabamento",
    type: "Plástico",
    weightKg: 85,
    date: "2025-11-11",
  },
  { id: 3, sector: "Armazém", type: "Papel", weightKg: 40, date: "2025-11-12" },
  {
    id: 4,
    sector: "Linha A - Montagem",
    type: "Óleo",
    weightKg: 10,
    date: "2025-11-13",
  },
  {
    id: 5,
    sector: "Linha B - Acabamento",
    type: "Metal",
    weightKg: 60,
    date: "2025-11-13",
  },
];

// Utility: summarize waste by type
function summarizeBy<T extends { type: string; weightKg: number }>(arr: T[]) {
  const map: Record<string, number> = {};
  for (const item of arr) {
    map[item.type] = (map[item.type] || 0) + item.weightKg;
  }
  return Object.entries(map).map(([type, weight]) => ({ type, weight }));
}

export default function GreenMetricsApp() {
  const [page, setPage] = useState<"dashboard" | "residues" | "settings">(
    "dashboard"
  );
  const [query, setQuery] = useState("");
  const [wasteData, setWasteData] = useState(MOCK_WASTE);

  const totals = useMemo(() => {
    const totalKg = wasteData.reduce((s, w) => s + w.weightKg, 0);
    const byType = summarizeBy(wasteData);
    const bySector: Record<string, number> = {};
    for (const w of wasteData)
      bySector[w.sector] = (bySector[w.sector] || 0) + w.weightKg;
    return { totalKg, byType, bySector };
  }, [wasteData]);

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <Logo />
          <nav className="space-x-2">
            <Button onClick={() => setPage("dashboard")}>Dashboard</Button>
            <Button onClick={() => setPage("residues")}>Resíduos</Button>
            <Button onClick={() => setPage("settings")}>Configurações</Button>
          </nav>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Dashboard de Resíduos Industriais — dados mockados
        </p>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: main page content */}
        <section className="lg:col-span-2">
          {page === "dashboard" && (
            <DashboardCard
              totals={totals}
              wasteData={wasteData}
              onFilter={(q: any) => setQuery(q)}
              query={query}
            />
          )}

          {page === "residues" && (
            <ResiduesPage
              data={wasteData}
              onAdd={(newItem: any) =>
                setWasteData((prev) => [
                  ...prev,
                  { id: prev.length + 1, ...newItem },
                ])
              }
              query={query}
              setQuery={setQuery}
            />
          )}

          {page === "settings" && <SettingsPage />}
        </section>

        {/* Right column: side metrics */}
        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumo Rápido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-2">
                Total de resíduos (kg): <strong>{totals.totalKg} kg</strong>
              </div>
              <div className="mb-2">
                Setor com maior geração:{" "}
                <strong>
                  {Object.entries(totals.bySector).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0] || "—"}
                </strong>
              </div>
              <div className="text-sm text-muted-foreground">Tipos:</div>
              <ul className="mt-2 list-disc list-inside">
                {totals.byType.map((t) => (
                  <li key={t.type}>
                    {t.type}: {t.weight} kg
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Setores</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {MOCK_SECTORS.map((s) => (
                  <li key={s.id} className="flex justify-between">
                    <span>{s.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {totals.bySector[s.name] || 0} kg
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  );
}

function DashboardCard({ totals, wasteData, onFilter, query }: any) {
  // simple chart placeholder with bars made from divs
  const byType = totals.byType;
  const max = Math.max(1, ...byType.map((b: any) => b.weight));

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Resumo</div>
              <div className="text-3xl font-semibold">{totals.totalKg} kg</div>
            </div>
            <div className="w-64">
              <Input
                placeholder="Filtrar por setor ou tipo..."
                value={query}
                onChange={(e: any) => onFilter(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium mb-2">
                Distribuição por tipo
              </h3>
              <div className="space-y-3">
                {byType.map((t: any) => (
                  <div key={t.type} className="flex items-center gap-3">
                    <div className="w-24 text-sm">{t.type}</div>
                    <div className="flex-1 bg-slate-100 rounded h-4 overflow-hidden">
                      <div
                        style={{ width: `${(t.weight / max) * 100}%` }}
                        className="h-4 bg-slate-500 rounded"
                      ></div>
                    </div>
                    <div className="w-16 text-right text-sm">{t.weight} kg</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Últimos registros</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Setor</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Peso (kg)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {wasteData
                    .slice(-5)
                    .reverse()
                    .map((w: any) => (
                      <TableRow key={w.id}>
                        <TableCell>{w.date}</TableCell>
                        <TableCell>{w.sector}</TableCell>
                        <TableCell>{w.type}</TableCell>
                        <TableCell>{w.weightKg}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ResiduesPage({ data, onAdd, query, setQuery }: any) {
  const [form, setForm] = useState({
    sector: MOCK_SECTORS[0].name,
    type: "Plástico",
    weightKg: 0,
    date: "",
  });

  const filtered = data.filter(
    (d: any) =>
      !query ||
      d.sector.toLowerCase().includes(query.toLowerCase()) ||
      d.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Registros de Resíduos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-2">
            <Input
              placeholder="Pesquisar..."
              value={query}
              onChange={(e: any) => setQuery(e.target.value)}
            />
            <Button
              onClick={() => {
                const { sector, type, weightKg, date } = form;
                if (!date || !weightKg) return alert("Preencha data e peso");
                onAdd({ sector, type, weightKg: Number(weightKg), date });
                setForm({ ...form, weightKg: 0, date: "" });
              }}
            >
              Adicionar
            </Button>
          </div>

          <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-2">
            <select
              className="p-2 rounded border"
              value={form.sector}
              onChange={(e) => setForm({ ...form, sector: e.target.value })}
            >
              {MOCK_SECTORS.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              className="p-2 rounded border"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            />
            <input
              className="p-2 rounded border"
              type="number"
              value={form.weightKg}
              onChange={(e) =>
                setForm({ ...form, weightKg: Number(e.target.value) })
              }
              placeholder="Peso (kg)"
            />
            <input
              className="p-2 rounded border"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Peso (kg)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((w: any) => (
                <TableRow key={w.id}>
                  <TableCell>{w.date}</TableCell>
                  <TableCell>{w.sector}</TableCell>
                  <TableCell>{w.type}</TableCell>
                  <TableCell>{w.weightKg}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Configurações</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label className="block text-sm">Meta mensal de redução (kg)</label>
            <input
              className="p-2 rounded border mt-1 w-40"
              defaultValue={200}
            />
          </div>

          <div>
            <label className="block text-sm">Notificações</label>
            <p className="text-sm text-muted-foreground">
              Receber alerta quando um setor ultrapassa 80% da meta.
            </p>
          </div>

          <div>
            <Button>Salvar</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
