import styled from 'styled-components'
import { cores } from '../../styles'

const FooterContainer = styled.footer`
  background-color: ${cores.vermelho};
  padding: 40px 0;
  text-align: center;
  margin-top: 80px;
`

const FooterLogo = styled.h1`
  font-size: 28px;
  font-weight: 900;
  color: ${cores.bege};
  font-style: italic;
  margin-bottom: 16px;
`

const FooterText = styled.p`
  color: ${cores.bege};
  font-size: 14px;
  line-height: 22px;
  max-width: 480px;
  margin: 0 auto;
`

const Footer = () => (
  <FooterContainer>
    <FooterLogo>efood</FooterLogo>
    <FooterText>
      A efood é uma plataforma para divulgação de estabelecimentos, a
      responsabilidade pela entrega, qualidade dos produtos é toda do
      estabelecimento contratante.
    </FooterText>
  </FooterContainer>
)

export default Footer
