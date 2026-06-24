import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { cores } from '../../styles'
import { Restaurante } from '../../types'

const Card = styled.div`
  background: ${cores.branco};
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
`

const CardImagem = styled.img`
  width: 100%;
  height: 217px;
  object-fit: cover;
  display: block;
`

const CardTags = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px 16px 0;
`

const Tag = styled.span`
  border: 1px solid ${cores.vermelho};
  color: ${cores.vermelho};
  font-size: 10px;
  font-weight: 700;
  padding: 4px 6px;
  border-radius: 4px;
  text-transform: uppercase;
`

const CardInfo = styled.div`
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const CardNome = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${cores.preto};
`

const CardNota = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: ${cores.preto};
`

const CardDescricao = styled.p`
  font-size: 14px;
  color: ${cores.cinza};
  line-height: 22px;
  padding: 0 16px;
`

const CardBtn = styled(Link)`
  display: block;
  margin: 16px;
  background-color: ${cores.vermelho};
  color: ${cores.branco};
  text-align: center;
  padding: 8px 16px;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
  border-radius: 4px;

  &:hover {
    opacity: 0.9;
  }
`

type Props = {
  restaurante: Restaurante
}

const RestauranteCard = ({ restaurante }: Props) => (
  <Card>
    <CardImagem src={restaurante.capa} alt={restaurante.titulo} />
    <CardTags>
      {restaurante.destacado && <Tag>Destaque da semana</Tag>}
      <Tag>{restaurante.tipo}</Tag>
    </CardTags>
    <CardInfo>
      <CardNome>{restaurante.titulo}</CardNome>
      <CardNota>⭐ {restaurante.avaliacao}</CardNota>
    </CardInfo>
    <CardDescricao>{restaurante.descricao}</CardDescricao>
    <CardBtn to={`/restaurante/${restaurante.id}`}>Saiba mais</CardBtn>
  </Card>
)

export default RestauranteCard
