import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Pic, type PicId } from '../Pic'
import { Btn, Container, Title } from '../ui'

const pouches: [PicId, string][] = [
  ['pigking-soup-packaging', 'Pepper pork stomach soup'],
  ['pigking-rendang-packaging', 'Pork rendang'],
  ['pigking-curry-packaging', 'Pork curry'],
  ['pigking-lurou-packaging', 'Taiwan lurou'],
  ['pigking-blackvinegar-packaging', 'Black vinegar trotter'],
]

function Tile({ name, what, color, light, className, children }: { name: string; what: string; color: string; light?: boolean; className: string; children: ReactNode }) {
  return (
    <Link
      to="/design"
      className={`group relative block overflow-hidden rounded-[24px] lg:rounded-[32px] ${light ? 'text-ink' : 'text-white'} ${className}`}
      style={{ backgroundColor: color }}
    >
      <div className="relative z-10 p-6 md:p-8">
        <h3 className="text-[26px] font-semibold leading-none tracking-[-0.035em] md:text-[34px]">{name}</h3>
        <p className="mt-2 text-[17px] opacity-80">{what}</p>
      </div>
      {children}
    </Link>
  )
}

const move = 'transition-transform duration-700 ease-out-expo'

export default function Print() {
  return (
    <section id="design" className="relative bg-white py-20 md:py-36">
      <Container>
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <Title size="xl" className="max-w-[8em]">
            Packaging, posters and banners
          </Title>
          <Btn to="/design" className="self-start md:self-end">
            See all of it
          </Btn>
        </div>

        <div className="mt-10 grid gap-3 md:mt-16 md:gap-5 lg:grid-cols-12">
          <Tile name="PigKing" what="Blind box packaging" color="#FFC51F" light className="h-[440px] md:h-[600px] lg:col-span-7 lg:h-[680px]">
            <div className={`absolute inset-x-0 bottom-0 mx-auto w-[96%] translate-y-[2%] drop-shadow-[0_40px_30px_rgba(120,60,0,0.35)] group-hover:-translate-y-[2%] group-hover:scale-[1.03] md:w-[86%] ${move}`}>
              <Pic id="pigking-cutout" alt="Two red PigKing blind boxes with a pig mascot" sizes="(min-width: 1024px) 50vw, 92vw" />
            </div>
          </Tile>

          <Tile name="Asco Beaut" what="Product poster" color="#F27FB2" light className="h-[480px] md:h-[600px] lg:col-span-5 lg:h-[680px]">
            <div className={`absolute left-1/2 top-[25%] w-[74%] max-w-[430px] -translate-x-1/2 rotate-[-5deg] overflow-hidden rounded-lg shadow-[0_40px_70px_-20px_rgba(110,10,60,0.55)] group-hover:rotate-0 ${move}`}>
              <Pic id="ascobeaut-poster" alt="Pink product poster for Asco Beaut" sizes="(min-width: 1024px) 430px, 74vw" />
            </div>
          </Tile>

          <Tile name="Eco Foya" what="Furniture and mattress posters" color="#17265C" className="h-[480px] md:h-[600px] lg:col-span-5 lg:h-[680px]">
            <div className={`absolute left-[7%] top-[27%] w-[46%] rotate-[-4deg] overflow-hidden rounded-lg shadow-[0_40px_70px_-20px_rgba(0,0,0,0.7)] group-hover:-translate-y-5 ${move}`}>
              <Pic id="ecofoya-sofa" alt="Sofa promotion for Eco Foya" sizes="(min-width: 1024px) 20vw, 46vw" />
            </div>
            <div className={`absolute left-[50%] top-[34%] w-[44%] rotate-[5deg] overflow-hidden rounded-lg shadow-[0_40px_70px_-20px_rgba(0,0,0,0.7)] group-hover:-translate-y-9 ${move}`}>
              <Pic id="ecofoya-mattress" alt="Mattress poster for Eco Foya" sizes="(min-width: 1024px) 20vw, 44vw" />
            </div>
          </Tile>

          <Tile name="Mr Pig" what="Heat-and-eat pouches" color="#E9572B" className="h-[400px] md:h-[600px] lg:col-span-7 lg:h-[680px]">
            <div className="absolute inset-x-[4%] top-[33%] flex justify-center md:top-[30%]">
              {pouches.map(([id, dish], i) => {
                const off = i - 2
                return (
                  <div
                    key={id}
                    className={`pouch relative -mx-[8%] w-[46%] md:-mx-[5%] md:w-[31%] shrink-0 overflow-hidden rounded-lg shadow-[0_30px_50px_-15px_rgba(60,10,0,0.6)] ${move}`}
                    style={{ '--off': off, zIndex: 5 - Math.abs(off) } as React.CSSProperties}
                  >
                    <Pic id={id} alt={`${dish} pouch designed for Mr Pig`} sizes="(min-width: 1024px) 18vw, (min-width: 768px) 31vw, 46vw" />
                  </div>
                )
              })}
            </div>
          </Tile>
        </div>
      </Container>
    </section>
  )
}
