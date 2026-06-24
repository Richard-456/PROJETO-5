import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { cores } from '../../styles'
import RestauranteCard from '../../components/RestauranteCard'
import { Restaurante } from '../../types'

const HeroBanner = styled.div`
  background-color: ${cores.vermelho};
  padding: 40px 0;
  text-align: center;
  margin-bottom: 80px;
`

const HeroTitle = styled.h2`
  font-size: 36px;
  font-weight: 900;
  color: ${cores.bege};
  font-style: italic;
  margin-bottom: 16px;
`

const HeroSubtitle = styled.p`
  font-size: 16px;
  color: ${cores.bege};
`

const Container = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 40px;
`

const SecaoTitulo = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${cores.preto};
  margin-bottom: 40px;
`

const Grid = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Home = () => {
  const [restaurantes, setRestaurantes] = useState<Restaurante[]>([])

  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((res) => setRestaurantes(res))
  }, [])

  return (
    <>
      <HeroBanner>
        <Container>
          <HeroTitle>Bem-vindo ao efood!</HeroTitle>
          <HeroSubtitle>
            Com diversas opções de restaurantes, você nunca vai passar fome!
          </HeroSubtitle>
        </Container>
      </HeroBanner>
      <Container>
        <SecaoTitulo>Restaurantes</SecaoTitulo>
        <Grid>
          {restaurantes.map((r) => (
            <li key={r.id}>
              <RestauranteCard restaurante={r} />
            </li>
          ))}
        </Grid>
      </Container>
    </>
  )
}

export default Home
