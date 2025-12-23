import React from 'react';
import { Link } from 'gatsby';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import Helmet from 'react-helmet';

import routes from '../routes';
import horsesLogo from '@images/logo/nibor.svg';
import kartIcon from '../carting/assets/kart.png';

const config = require('../config/siteConfig');

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

const Root = styled.div({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: '#0a0a0f',
  fontFamily: "'Poppins', sans-serif",
});

const Header = styled.header({
  padding: '24px 32px',
  display: 'flex',
  justifyContent: 'center',
  animation: `${fadeIn} 0.6s ease-out`,
});

const Logo = styled.span({
  fontSize: 28,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  background: 'linear-gradient(135deg, #FFA62D 0%, #FFD700 50%, #FFA62D 100%)',
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  animation: `${shimmer} 3s linear infinite`,
});

const Main = styled.main({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 24px',
});

const Title = styled.h1({
  fontSize: 'clamp(24px, 5vw, 40px)',
  fontWeight: 600,
  color: '#fff',
  textAlign: 'center',
  marginBottom: 16,
  animation: `${fadeIn} 0.6s ease-out 0.1s both`,
});

const Subtitle = styled.p({
  fontSize: 'clamp(14px, 2.5vw, 18px)',
  color: 'rgba(255, 255, 255, 0.6)',
  textAlign: 'center',
  maxWidth: 500,
  marginBottom: 60,
  lineHeight: 1.6,
  animation: `${fadeIn} 0.6s ease-out 0.2s both`,
});

const CardsContainer = styled.div({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: 24,
  width: '100%',
  maxWidth: 900,
  animation: `${fadeIn} 0.6s ease-out 0.3s both`,

  '@media (min-width: 768px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 32,
  },
});

const Card = styled(Link)<{ variant: 'horses' | 'carting' }>(({ variant }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  aspectRatio: '4 / 3',
  padding: 32,
  overflow: 'hidden',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  background: 'linear-gradient(145deg, #1a3050 0%, #000F3E 100%)',
  // Cut corner at top-right (horses) or top-left (carting) for variety
  clipPath: variant === 'horses'
    ? 'polygon(0 0, calc(100% - 50px) 0, 100% 50px, 100% 100%, 0 100%)'
    : 'polygon(50px 0, 100% 0, 100% 100%, 0 100%, 0 50px)',

  // Vertical accent stripe
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: variant === 'horses' ? 'auto' : 0,
    right: variant === 'horses' ? 0 : 'auto',
    width: 6,
    height: '100%',
    background: 'linear-gradient(180deg, #FFA62D 0%, rgba(255, 166, 45, 0.3) 100%)',
  },

  // Glow effect on hover
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: variant === 'horses'
      ? 'radial-gradient(ellipse at 70% 30%, rgba(255, 166, 45, 0.12) 0%, transparent 60%)'
      : 'radial-gradient(ellipse at 30% 30%, rgba(255, 166, 45, 0.12) 0%, transparent 60%)',
    opacity: 0,
    transition: 'opacity 0.3s ease',
    pointerEvents: 'none',
  },

  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 60px rgba(255, 166, 45, 0.25)',

    '&::after': {
      opacity: 1,
    },
  },

  '@media (min-width: 768px)': {
    aspectRatio: '3 / 2',
    padding: 40,
    // Larger cut on desktop
    clipPath: variant === 'horses'
      ? 'polygon(0 0, calc(100% - 70px) 0, 100% 70px, 100% 100%, 0 100%)'
      : 'polygon(70px 0, 100% 0, 100% 100%, 0 100%, 0 70px)',
  },
}));

const IconWrapper = styled.div<{ variant: 'horses' | 'carting' }>(({ variant }) => ({
  position: 'absolute',
  top: variant === 'horses' ? 0 : 12,
  // Align with card padding (matches text alignment)
  left: variant === 'horses' ? 32 : 'auto',
  right: variant === 'horses' ? 'auto' : 30,
  fontSize: 75,

  '& img': {
    width: 135,
    height: 'auto',
    objectFit: 'contain',
  },

  '@media (min-width: 768px)': {
    left: variant === 'horses' ? 40 : 'auto',
    right: variant === 'horses' ? 'auto' : 30,
  },
}));

const CardTitle = styled.h2({
  fontSize: 'clamp(28px, 4vw, 36px)',
  fontWeight: 700,
  color: '#fff',
  marginBottom: 8,
  zIndex: 1,
});

const CardDescription = styled.p({
  fontSize: 'clamp(14px, 2vw, 16px)',
  color: 'rgba(255, 255, 255, 0.7)',
  lineHeight: 1.5,
  zIndex: 1,
  maxWidth: 280,
});

const ArrowIndicator = styled.span<{ variant: 'horses' | 'carting' }>({
  position: 'absolute',
  bottom: 24,
  right: 24,
  width: 48,
  height: 48,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 166, 45, 0.2)',
  color: '#FFA62D',
  fontSize: 20,
  transition: 'transform 0.3s ease, background 0.3s ease',

  'a:hover &': {
    transform: 'translateX(4px)',
    background: 'rgba(255, 166, 45, 0.3)',
  },

  '@media (min-width: 768px)': {
    bottom: 32,
    right: 32,
  },
});

const Footer = styled.footer({
  padding: '24px 32px',
  textAlign: 'center',
  animation: `${fadeIn} 0.6s ease-out 0.4s both`,
});

const FooterText = styled.p({
  fontSize: 14,
  color: 'rgba(255, 255, 255, 0.4)',
});

const PickerPage: React.FC = () => {
  return (
    <Root>
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css?family=Poppins:400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <html lang={config.siteLang} />
        <title>Nibor - Välj destination</title>
        <meta name="description" content="Välkommen till Nibor. Välj mellan våra häst- och gokart-avdelningar." />
      </Helmet>

      <Header>
        <Logo>NIBOR</Logo>
      </Header>

      <Main>
        <Title>Välkommen till Nibor</Title>
        <Subtitle>
          Välj vilken del av vår verksamhet du vill utforska
        </Subtitle>

        <CardsContainer>
          <Card to={routes.CARTING_HOME} variant="carting">
            <IconWrapper variant="carting">
              <img src={kartIcon} alt="" style={{ width: 64, filter: 'brightness(0) saturate(100%) invert(65%) sepia(73%) saturate(615%) hue-rotate(357deg) brightness(101%) contrast(104%)', transform: 'scaleX(-1)' }} />
            </IconWrapper>
            <CardTitle>Gokart</CardTitle>
            <CardDescription>
              Läs mer om vår gokart verksamhet 
            </CardDescription>
            <ArrowIndicator variant="carting">→</ArrowIndicator>
          </Card>

          <Card to={routes.HORSES_HOME} variant="horses">
            <IconWrapper variant="horses">
              <img src={horsesLogo} alt="" />
            </IconWrapper>
            <CardTitle>Hästar</CardTitle>
            <CardDescription>
              PRE-hästar med hög kvalité 
            </CardDescription>
            <ArrowIndicator variant="horses">→</ArrowIndicator>
          </Card>

          
        </CardsContainer>
      </Main>

      <Footer>
        <FooterText>© {new Date().getFullYear()} Nibor</FooterText>
      </Footer>
    </Root>
  );
};

export default PickerPage;
