import { Container, TextLink, Title } from '../ui'

const widths = [1200, 1920, 2880]

// Everything on one wall. On a phone the picture is wider than the screen
// and you swipe along it.
export default function Print() {
  return (
    <section id="design" className="pt-24 md:pt-36">
      <Container>
        <Title>We design packaging and posters too</Title>
      </Container>
      <div
        role="region"
        aria-label="Packaging and posters we designed"
        tabIndex={0}
        className="mx-auto mt-7 max-w-[1920px] overflow-x-auto bg-stone [scrollbar-width:none] md:mt-10 md:overflow-hidden [&::-webkit-scrollbar]:hidden"
      >
        <img
          src="/images/scene/print-1920.webp"
          srcSet={widths.map((w) => `/images/scene/print-${w}.webp ${w}w`).join(', ')}
          sizes="(min-width: 768px) 100vw, 990px"
          width={2880}
          height={1280}
          loading="lazy"
          decoding="async"
          alt="A mattress poster and a sofa poster for Eco Foya, a beauty poster for Asco Beaut, a red PigKing blind box and three Mr Pig meal packs, standing against a sunlit wall"
          className="block h-[440px] w-auto max-w-none md:h-auto md:w-full"
        />
      </div>
      <Container className="mt-4 md:mt-5">
        <p className="max-w-[44em] text-pretty">
          Mattress and sofa posters for Eco Foya, a beauty poster for Asco Beaut, a blind box for PigKing and meal packs for Mr Pig.{' '}
          <TextLink to="/design">See all of it</TextLink>
        </p>
      </Container>
    </section>
  )
}
