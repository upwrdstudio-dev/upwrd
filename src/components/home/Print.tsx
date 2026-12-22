import { Container, Title, TextLink } from '../ui'
import { PicRow, type RowItem } from '../Pic'

const pouches: RowItem[] = (
  [
    ['blackvinegar', 'Black vinegar trotter'],
    ['curry', 'Pork curry'],
    ['rendang', 'Pork rendang'],
    ['lurou', 'Taiwan lurou'],
    ['soup', 'Pepper pork stomach soup'],
  ] as const
).map(([id, dish]) => ({ id: `pigking-${id}-packaging`, alt: `${dish} pouch designed for Mr Pig` }))

export default function Print() {
  return (
    <section id="design" className="pt-20 md:pt-32">
      <Container>
        <Title>Packaging, posters and banners</Title>
        <PicRow className="mt-8 md:mt-10" groups={[pouches.slice(0, 2), pouches.slice(2)]} />
        <p className="mt-3 max-w-[38em] text-[16px] leading-relaxed text-ink/75">
          Heat-and-eat pouches for Mr Pig. Five dishes on one layout, so a new flavour only needs a new photo, a name and a colour.
        </p>

        <PicRow
          className="mt-10 md:mt-14"
          groups={[
            [{ id: 'butcher-mothersday', alt: 'Mother’s Day banner for an online butcher' }],
            [
              { id: 'cabinetry-poster', alt: 'Poster for a custom cabinet maker' },
              { id: 'ascobeaut-banner', alt: 'Roll-up banner for Asco Beaut' },
              { id: 'ecofoya-sofa', alt: 'Sofa promotion for Eco Foya' },
            ],
          ]}
        />
        <p className="mt-3 max-w-[38em] text-[16px] leading-relaxed text-ink/75">
          A Mother’s Day banner for an online butcher, a cabinet maker’s poster, a roll-up for Asco Beaut and a sofa promotion for
          Eco Foya. <TextLink to="/design">See all of it</TextLink>
        </p>
      </Container>
    </section>
  )
}
