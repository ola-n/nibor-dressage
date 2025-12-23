import React from 'react';
import { connect } from 'react-redux';
import { Link } from 'gatsby';
import styled from '@emotion/styled';

import { breakpoints, navbarSpec, zIndexDefinition } from '@spec/ui-spec';
import { animationTimings } from '@spec/animations';
import { colors, niborHorizontalGradient } from '@spec/colors/';
import { useSiteContext } from '../../state/SiteContext';

import { Banner, MainContainer } from '@components/Grid';
import { NavbarLink } from '@components/Typography';
import Burger from './Burger';
import Navmenu from './NavMenu';
import horseLogo from '@images/logo/nibor.svg';
import kartLogo from '../../carting/assets/kart.png';

export const NavbarPlaceholder = styled.div({
  width: '100%',
  position: 'relative',
  height: navbarSpec.heightSmall,

  [breakpoints.desktopSmall]: {
    height: navbarSpec.heightLarge,
  },
});

export const FixedNavbar = styled(Banner)({
  background: niborHorizontalGradient,
  width: '100%',
  position: 'fixed',
  top: 0,
  zIndex: zIndexDefinition.navbar,
  color: colors.primary_white,
  overflow: 'visible',
});

const NavbarContent = styled(MainContainer)({
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: navbarSpec.heightSmall,

  [breakpoints.desktopSmall]: {
    height: navbarSpec.heightLarge,
  },
});

const NavLinks = styled.nav({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'flex-end',
  alignItems: 'center',
  height: '100%',
  width: '100%',
});

const Logo = styled('img')({
  margin: 0,
});

const KartLogo = styled.div<{ iconUrl: string }>(({ iconUrl }) => ({
  margin: 0,
  width: 52,
  height: 52,
  background: `linear-gradient(135deg, ${colors.primary_yellow} 45%, ${colors.primary_white} 130%)`,
  maskImage: `url(${iconUrl})`,
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskImage: `url(${iconUrl})`,
  WebkitMaskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
}));

const KartBrand = styled.div({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
});

const KartBrandText = styled.span({
  color: colors.primary_white,
  fontSize: 16,
  fontWeight: 400,
  letterSpacing: '0.02em',
  fontFamily: "'Exo 2', sans-serif"
});

const ContentCover = styled.div({
  width: '100%',
  height: '100vh',
  backgroundColor: colors.primary_black,
  position: 'absolute',
  top: 0,
  left: 0,
  opacity: 0.6,
  transition: `opacity ${animationTimings.navMenuAnimationTime}ms linear`,
});

const LinkContainer = styled.div({
  display: 'flex',
  flexDirection: 'column',
});

const LinkLine = styled.div({
  width: '100%',
  height: 1,
  paddingLeft: 42,
  marginTop: 7,

  '& div': {
    width: '100%',
    height: '100%',
    backgroundColor: colors.primary_yellow,
  },
});

interface NavbarInnerProps {
  navMenuOpen: boolean;
  setOpen: () => void;
  currentPage: string;
}

const NavbarInner: React.FC<NavbarInnerProps> = ({
  navMenuOpen,
  setOpen,
  currentPage,
}) => {
  const { navLinks, homeRoute, section } = useSiteContext();
  const isCarting = section === 'carting';

  return (
    <NavbarPlaceholder>
      <FixedNavbar className={navMenuOpen ? 'pad-for-removed-scrollbar' : ''}>
        <NavbarContent>
          <Link to={homeRoute}>
            {isCarting ? (
              <KartBrand>
                <KartLogo iconUrl={kartLogo} />
                <KartBrandText>NIBOR KARTING</KartBrandText>
              </KartBrand>
            ) : (
              <Logo src={horseLogo} />
            )}
          </Link>

          <LinkContainer>
            <NavLinks>
              {navLinks.map((link) => (
                <NavbarLink
                  key={link.route}
                  to={link.route}
                  selected={currentPage === link.route}
                >
                  {link.label}
                </NavbarLink>
              ))}
              <Burger navMenuOpen={navMenuOpen} setOpen={setOpen} />
            </NavLinks>

            <LinkLine>
              <div />
            </LinkLine>
          </LinkContainer>
        </NavbarContent>

        <Navmenu navMenuOpen={navMenuOpen} setOpen={setOpen} />
        <ContentCover
          style={{
            opacity: navMenuOpen ? 0.6 : 0,
            cursor: navMenuOpen ? 'pointer' : 'auto',
            pointerEvents: navMenuOpen ? 'all' : 'none',
          }}
          onClick={() => setOpen()}
        />
      </FixedNavbar>
    </NavbarPlaceholder>
  );
};

const mapStateToProps = (state: { navigation: { currentPage: string } }) => ({
  currentPage: state.navigation.currentPage,
});

const Navbar = connect(mapStateToProps)(NavbarInner);

export default Navbar;
