import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Pic, type PicId } from '../Pic'
import { Btn, Container, Title } from '../ui'

const pouches: [PicId, string][] = [
  ['pigking-rendang-packaging', 'Pork rendang'],
  ['pigking-curry-packaging', 'Pork curry'],
  ['pigking-lurou-packaging', 'Taiwan lurou'],
]

function Tile({ name, what, className, height = 'h-[360px]', children }: { name: string; what: string; className: string; height?: string; children: ReactNode }) {
  return (
    <Link to="/design" className={`group block ${className}`}>
      <div className={`flex ${height} items-center justify-center overflow-hidden rounded-2xl bg-paper transition-colors duration-300 group-hover:bg-mist md:h-[520px]`}>{children}</div>
      <h3 className="mt-4 text-[20px] font-medium tracking-[-0.02em]">{name}</h3>
      <p className="mt-0.5 text-[17px] text-ink/60">{what}</p>
    </Link>
  )
}

const sheet = 'overflow-hidden rounded-md shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)]'

export default function Print() {
  return (
    <section id="design" className="pt-24 md:pt-40">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Title className="max-w-[10em]">Packaging, posters and banners</Title>
          <Btn to="/design" tone="line">
            All design work
          </Btn>
        </div>

        <div className="mt-9 grid gap-x-6 gap-y-10 md:mt-12 md:gap-y-14 lg:grid-cols-12">
          <Tile name="PigKing" what="Blind box packaging" className="lg:col-span-7">
            <div className="w-[84%] drop-shadow-[0_24px_24px_rgba(0,0,0,0.16)] md:w-[72%]">
              <Pic id="pigking-cutout" alt="Two red PigKing blind boxes with a pig mascot" sizes="(min-width: 1024px) 42vw, 84vw" />
            </div>
          </Tile>
          <Tile name="Asco Beaut" what="Product poster" className="lg:col-span-5">
            <div className={`w-[212px] md:w-[306px] ${sheet}`}>
              <Pic id="ascobeaut-poster" alt="Pink product poster for Asco Beaut" sizes="306px" />
            </div>
          </Tile>
          <Tile name="Eco Foya" what="Furniture and mattress posters" className="lg:col-span-5">
            <div className="flex items-center gap-3 md:gap-5">
              <div className={`w-[148px] md:w-[232px] ${sheet}`}>
                <Pic id="ecofoya-sofa" alt="Sofa promotion for Eco Foya" sizes="232px" />
              </div>
              <div className={`w-[131px] md:w-[206px] ${sheet}`}>
                <Pic id="ecofoya-mattress" alt="Mattress poster for Eco Foya" sizes="206px" />
              </div>
            </div>
          </Tile>
          <Tile name="Mr Pig" what="Heat-and-eat pouches" height="h-[230px]" className="lg:col-span-7">
            <div className="flex w-full items-center justify-center gap-2.5 px-4 md:gap-5 md:px-8">
              {pouches.map(([id, dish]) => (
                <div key={id} className={`min-w-0 max-w-[230px] flex-1 ${sheet}`}>
                  <Pic id={id} alt={`${dish} pouch designed for Mr Pig`} sizes="(min-width: 768px) 230px, 30vw" />
                </div>
              ))}
            </div>
          </Tile>
        </div>
      </Container>
    </section>
  )
}
