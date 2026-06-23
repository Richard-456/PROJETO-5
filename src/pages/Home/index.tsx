import styled from 'styled-components'
import { cores } from '../../styles'
import RestauranteCard from '../../components/RestauranteCard'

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

const restaurantes = [
  {
    id: 1,
    nome: 'Hioki Sushi',
    categoria: 'Japonesa',
    nota: 4.9,
    descricao:
      'Peça já o seu sushi! Entrega em toda a cidade. O melhor sushi da cidade está aqui.',
    imagem:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80',
    destaque: true
  },
  {
    id: 2,
    nome: 'La Bella Italia',
    categoria: 'Italiana',
    nota: 4.7,
    descricao:
      'A melhor pizza e massa da cidade. Ingredientes frescos e receitas tradicionais italianas.',
    imagem:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    destaque: false
  },
  {
    id: 3,
    nome: 'Burger House',
    categoria: 'Americana',
    nota: 4.8,
    descricao:
      'Os melhores hambúrgueres artesanais da cidade. Carnes selecionadas e ingredientes premium.',
    imagem:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    destaque: false
  },
  {
    id: 4,
    nome: 'Cantina do Chef',
    categoria: 'Brasileira',
    nota: 4.6,
    descricao:
      'Comida caseira com o sabor de sempre. Pratos tradicionais brasileiros feitos com muito carinho.',
    imagem:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    destaque: false
  }
]

const Home = () => (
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
            <RestauranteCard {...r} />
          </li>
        ))}
      </Grid>
    </Container>
  </>
)

export default Home
