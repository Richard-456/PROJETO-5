import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { cores } from '../../styles'

const HeaderContainer = styled.header`
  background-color: ${cores.bege};
  padding: 24px 0;
  border-bottom: 1px solid ${cores.vermelho};
`

const HeaderContent = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: 900;
  color: ${cores.vermelho};
  text-decoration: none;
  font-style: italic;
`

const Nav = styled.nav`
  display: flex;
  gap: 24px;
  align-items: center;

  a {
    color: ${cores.vermelho};
    text-decoration: none;
    font-weight: 700;
    font-size: 14px;

    &:hover {
      text-decoration: underline;
    }
  }
`

const Header = () => (
  <HeaderContainer>
    <HeaderContent>
      <Logo to="/">efood</Logo>
      <Nav>
        <Link to="/">Restaurantes</Link>
      </Nav>
    </HeaderContent>
  </HeaderContainer>
)

export default Header
