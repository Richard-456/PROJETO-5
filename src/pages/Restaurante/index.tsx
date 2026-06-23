import { useParams, Link } from 'react-router-dom'
import styled from 'styled-components'
import { cores } from '../../styles'

const Hero = styled.div<{ imagem: string }>`
  height: 280px;
  background-image: url(${(props) => props.imagem});
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
  }
`

const HeroContent = styled.div`
  position: relative;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 40px 24px;
  width: 100%;
`

const RestauranteNome = styled.h1`
  font-size: 32px;
  font-weight: 900;
  color: ${cores.branco};
  font-style: italic;
`

const Container = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 40px 40px;
`

const SecaoTitulo = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${cores.preto};
  margin-bottom: 40px;
`

const CardapioGrid = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const ItemCard = styled.li`
  background: ${cores.branco};
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
`

const ItemImagem = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  flex-shrink: 0;
`

const ItemInfo = styled.div`
  padding: 8px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const ItemNome = styled.h3`
  font-size: 14px;
  font-weight: 700;
  color: ${cores.preto};
`

const ItemDescricao = styled.p`
  font-size: 12px;
  color: ${cores.cinza};
  line-height: 18px;
`

const ItemPreco = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${cores.preto};
`

const BtnVoltar = styled(Link)`
  display: inline-block;
  margin-bottom: 24px;
  color: ${cores.vermelho};
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;

  &:hover {
    text-decoration: underline;
  }
`

const restaurantes = [
  {
    id: 1,
    nome: 'Hioki Sushi',
    imagem:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&q=80',
    cardapio: [
      {
        id: 1,
        nome: 'Combo Especial',
        descricao: '20 peças variadas de sushi e sashimi.',
        preco: 89.9,
        imagem:
          'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=300&q=80'
      },
      {
        id: 2,
        nome: 'Temaki Salmão',
        descricao: 'Temaki de salmão com cream cheese.',
        preco: 32.9,
        imagem:
          'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=300&q=80'
      }
    ]
  },
  {
    id: 2,
    nome: 'La Bella Italia',
    imagem:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80',
    cardapio: [
      {
        id: 1,
        nome: 'Pizza Margherita',
        descricao: 'Molho de tomate, mussarela e manjericão fresco.',
        preco: 49.9,
        imagem:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&q=80'
      },
      {
        id: 2,
        nome: 'Spaghetti Carbonara',
        descricao: 'Massa fresca com bacon, ovos e queijo parmesão.',
        preco: 42.9,
        imagem:
          'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&q=80'
      }
    ]
  }
]

const Restaurante = () => {
  const { id } = useParams()
  const restaurante = restaurantes.find((r) => r.id === Number(id))

  if (!restaurante) {
    return (
      <Container>
        <BtnVoltar to="/">← Voltar</BtnVoltar>
        <p>Restaurante não encontrado.</p>
      </Container>
    )
  }

  return (
    <>
      <Hero imagem={restaurante.imagem}>
        <HeroContent>
          <RestauranteNome>{restaurante.nome}</RestauranteNome>
        </HeroContent>
      </Hero>
      <Container>
        <BtnVoltar to="/">← Voltar para restaurantes</BtnVoltar>
        <SecaoTitulo>Cardápio</SecaoTitulo>
        <CardapioGrid>
          {restaurante.cardapio.map((item) => (
            <ItemCard key={item.id}>
              <ItemImagem src={item.imagem} alt={item.nome} />
              <ItemInfo>
                <ItemNome>{item.nome}</ItemNome>
                <ItemDescricao>{item.descricao}</ItemDescricao>
                <ItemPreco>R$ {item.preco.toFixed(2)}</ItemPreco>
              </ItemInfo>
            </ItemCard>
          ))}
        </CardapioGrid>
      </Container>
    </>
  )
}

export default Restaurante
