import styled from 'styled-components'
import { cores } from '../../styles'
import { ItemCardapio } from '../../types'

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`

const ModalContainer = styled.div`
  background: ${cores.cinza};
  max-width: 560px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

const ModalImagem = styled.img`
  width: 100%;
  height: 240px;
  object-fit: cover;
  display: block;
`

const ModalContent = styled.div`
  padding: 32px;
`

const ModalNome = styled.h2`
  font-size: 18px;
  font-weight: 900;
  color: ${cores.branco};
  margin-bottom: 16px;
`

const ModalDescricao = styled.p`
  font-size: 14px;
  color: ${cores.branco};
  line-height: 22px;
  margin-bottom: 8px;
`

const ModalPorcao = styled.p`
  font-size: 14px;
  color: ${cores.branco};
  line-height: 22px;
  margin-bottom: 24px;
`

const ModalPreco = styled.p`
  font-size: 14px;
  color: ${cores.branco};
  font-weight: 700;
  margin-bottom: 16px;
`

const BtnAdicionar = styled.button`
  background: ${cores.vermelho};
  color: ${cores.branco};
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  width: 100%;
  margin-bottom: 8px;

  &:hover {
    opacity: 0.9;
  }
`

const BtnFechar = styled.button`
  background: transparent;
  color: ${cores.branco};
  border: 1px solid ${cores.branco};
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  width: 100%;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`

type Props = {
  item: ItemCardapio
  aoFechar: () => void
}

const Modal = ({ item, aoFechar }: Props) => (
  <Overlay onClick={aoFechar}>
    <ModalContainer onClick={(e) => e.stopPropagation()}>
      <ModalImagem src={item.foto} alt={item.nome} />
      <ModalContent>
        <ModalNome>{item.nome}</ModalNome>
        <ModalDescricao>{item.descricao}</ModalDescricao>
        <ModalPorcao>Serve: {item.porcao}</ModalPorcao>
        <ModalPreco>R$ {item.preco.toFixed(2)}</ModalPreco>
        <BtnAdicionar>Adicionar ao carrinho</BtnAdicionar>
        <BtnFechar onClick={aoFechar}>Fechar</BtnFechar>
      </ModalContent>
    </ModalContainer>
  </Overlay>
)

export default Modal
