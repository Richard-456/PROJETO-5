import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { cores } from '../../styles'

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
  display: flex;
  align-items: center;
  gap: 4px;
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
  id: number
  nome: string
  categoria: string
  nota: number
  descricao: string
  imagem: string
  destaque?: boolean
}

const RestauranteCard = ({
  id,
  nome,
  categoria,
  nota,
  descricao,
  imagem,
  destaque
}: Props) => (
  <Card>
    <CardImagem src={imagem} alt={nome} />
    <CardTags>
      {destaque && <Tag>Destaque da semana</Tag>}
      <Tag>{categoria}</Tag>
    </CardTags>
    <CardInfo>
      <CardNome>{nome}</CardNome>
      <CardNota>⭐ {nota}</CardNota>
    </CardInfo>
    <CardDescricao>{descricao}</CardDescricao>
    <CardBtn to={`/restaurante/${id}`}>Saiba mais</CardBtn>
  </Card>
)

export default RestauranteCard
