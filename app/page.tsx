import { Button } from "./_components/ui/button";
import Link from "next/link";
import Logo from "./_components/ui/Logo";

export default function Home() {
  return (
    <div>
      <header className="relative h-svh w-full bg-[url('/images/florest-background.jpg')] bg-cover bg-center bg-fixed">
        <div className=" h-full w-full bg-[#000000a2] flex justify-center items-center">
          <div className="position fixed top-0 left-0 w-full">
            <nav className="flex gap-2 items-center max-w-7xl m-auto p-4">
              <Logo />
            </nav>
          </div>
          <div className="max-w-7xl m-auto">
            <div className="flex justify-center items-center flex-col">
              <h2 className="2xl:text-4xl font-bold">Natureza.</h2>
            </div>
          </div>
        </div>
      </header>

      <div>
        <main className="min-h-screen max-w-7xl m-auto p-4 pt-12">
          <div>
            <p className="text-lg text-justify mb-4">
              O GreenMetrics é uma plataforma web criada para ajudar fábricas a
              acompanhar e reduzir a geração de resíduos de forma simples,
              visual e eficiente. Através de um painel intuitivo, o sistema
              apresenta indicadores essenciais sobre os resíduos produzidos em
              cada setor, permitindo que gestores e colaboradores identifiquem
              rapidamente pontos de desperdício e oportunidades de melhoria.
            </p>

            <p className="text-lg text-justify mb-4">
              Com dados organizados, gráficos claros e registros atualizados, o
              GreenMetrics facilita a tomada de decisão e incentiva práticas
              alinhadas ao ODS 12 – Consumo e Produção Responsáveis.
            </p>

            <p className="text-lg text-justify mb-4">
              Seu diferencial está na combinação de interface moderna,
              facilidade de uso e foco real em sustentabilidade industrial,
              oferecendo uma visão completa do impacto ambiental da produção e
              ajudando a construir processos mais limpos e eficientes.
            </p>

            <p className="text-lg text-justify mb-4">
              GreenMetrics — tecnologia e sustentabilidade trabalhando juntas
              pelo futuro da indústria.
            </p>
          </div>

          <div className="flex justify-center mt-12">
            <Link href={"/platform"}>
              <Button>Ir a plataforma</Button>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
