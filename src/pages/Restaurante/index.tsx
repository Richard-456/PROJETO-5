import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import styled from 'styled-components'
import { cores } from '../../styles'
import { Restaurante as RestauranteType, ItemCardapio } from '../../types'
import Modal from '../../components/Modal'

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
  background: ${cores.cinza};
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

const ItemImagem = styled.img`
  width: 100%;
  height: 168px;
  object-fit: cover;
  display: block;
`

const ItemInfo = styled.div`
  padding: 8px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`

const ItemNome = styled.h3`
  font-size: 14px;
  font-weight: 700;
  color: ${cores.branco};
`

const ItemDescricao = styled.p`
  font-size: 12px;
  color: ${cores.branco};
  line-height: 18px;
  flex: 1;
`

const BtnComprar = styled.button`
  background: ${cores.vermelho};
  color: ${cores.branco};
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 8px;

  &:hover {
    opacity: 0.9;
  }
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

const Restaurante = () => {
  const { id } = useParams()
  const [restaurante, setRestaurante] = useState<RestauranteType | null>(null)
  const [itemSelecionado, setItemSelecionado] = useState<ItemCardapio | null>(
    null
  )

  useEffect(() => {
    fetch(`https://api-ebac.vercel.app/api/efood/restaurantes/${id}`)
      .then((res) => res.json())
      .then((res) => setRestaurante(res))
  }, [id])

  if (!restaurante) return <Container>Carregando...</Container>

  return (
    <>
      {itemSelecionado && (
        <Modal
          item={itemSelecionado}
          aoFechar={() => setItemSelecionado(null)}
        />
      )}
      <Hero imagem={restaurante.capa}>
        <HeroContent>
          <RestauranteNome>{restaurante.titulo}</RestauranteNome>
        </HeroContent>
      </Hero>
      <Container>
        <BtnVoltar to="/">← Voltar para restaurantes</BtnVoltar>
        <SecaoTitulo>Cardápio</SecaoTitulo>
        <CardapioGrid>
          {restaurante.cardapio.map((item) => (
            <ItemCard key={item.id}>
              <ItemImagem src={item.foto} alt={item.nome} />
              <ItemInfo>
                <ItemNome>{item.nome}</ItemNome>
                <ItemDescricao>{item.descricao}</ItemDescricao>
                <BtnComprar onClick={() => setItemSelecionado(item)}>
                  Adicionar ao carrinho
                </BtnComprar>
              </ItemInfo>
            </ItemCard>
          ))}
        </CardapioGrid>
      </Container>
    </>
  )
}

export default Restaurante
