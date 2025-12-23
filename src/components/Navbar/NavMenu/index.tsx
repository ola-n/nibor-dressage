import React from 'react';
import { navigate } from 'gatsby';
import { connect } from 'react-redux';
import styled from '@emotion/styled';

import { colors } from '@spec/colors/';
import { zIndexDefinition } from '@spec/ui-spec';
import { animationTimings } from '@spec/animations';
import { useSiteContext } from '../../../state/SiteContext';

import { NavMenuLink } from '@components/Typography';
import Burger from '../Burger';

const StyledMenu = styled.nav<{ open?: boolean }>(
  {
    transform: 'translateX(100%)',
    display: 'flex',
    flexDirection: 'column',
    background: colors.primary_white,
    height: '100vh',
    textAlign: 'left',
    padding: 32,
    boxShadow: '3px 0 7px 0 rgba(0, 0, 0, 0.2)',

    transition: `transform ${animationTimings.navMenuAnimationTime}ms ease-in-out, opacity ${animationTimings.navMenuAnimationTime}ms linear`,
    width: '100%',
    maxWidth: 480,
    zIndex: zIndexDefinition.aboveAll,
    position: 'fixed',
    top: 0,
    right: 0,
  },
  ({ open }) => {
    if (open) return { transform: 'translateX(0)', opacity: 1 };
  }
);

const BurgerWrap = styled.div({
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-end',
});

const NavLinks = styled.nav({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: 32,
  height: '100%',
  width: '100%',
});

interface NavMenuInnerProps {
  navMenuOpen: boolean;
  setOpen: () => void;
  currentPage: string;
}

const NavMenuInner: React.FC<NavMenuInnerProps> = ({
  navMenuOpen,
  setOpen,
  currentPage,
}) => {
  const { navLinks } = useSiteContext();

  return (
    <StyledMenu open={navMenuOpen}>
      <BurgerWrap>
        <Burger
          navMenuOpen={navMenuOpen}
          setOpen={setOpen}
          navMenuButton={true}
        />
      </BurgerWrap>
      <NavLinks>
        {navLinks.map((link) => (
          <NavMenuLink
            key={link.route}
            selected={currentPage === link.route}
            onClick={() => {
              setOpen();
              setTimeout(() => {
                navigate(link.route);
              }, animationTimings.navMenuAnimationTime);
            }}
          >
            {link.label}
          </NavMenuLink>
        ))}
      </NavLinks>
    </StyledMenu>
  );
};

interface StateProps {
  currentPage: string;
}

const mapStateToProps = (state: { navigation: { currentPage: string } }): StateProps => ({
  currentPage: state.navigation.currentPage,
});

const NavMenu = connect(mapStateToProps)(NavMenuInner);

export default NavMenu;
