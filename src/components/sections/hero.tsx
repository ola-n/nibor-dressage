import React from 'react';
import styled from '@emotion/styled';
import { GatsbyImage, getImage, ImageDataLike } from 'gatsby-plugin-image';

import { breakpoints } from '@spec/ui-spec';
import { colors } from '@spec/colors/';

import { Banner, MainContainer } from '@components/Grid';

interface HeroRootProps {
  background?: string;
  backgroundColor?: string;
}

const HeroRoot = styled(Banner)<HeroRootProps>(
  {
    color: colors.primary_white,
    position: 'relative',
    overflow: 'hidden',
  },
  ({ background }) => !!background && { background },
  ({ backgroundColor }) => !!backgroundColor && { backgroundColor }
);

const HeroContent = styled(MainContainer)({
  display: 'flex',
  flexDirection: 'column',

  [breakpoints.desktopSmall]: {
    flexDirection: 'row',
  },
});

const TextContainer = styled.div({
  paddingTop: 16,
  paddingBottom: 32,
  paddingRight: 8,
  width: '100%',

  [breakpoints.desktopSmall]: {
    paddingTop: 32,
    paddingBottom: 92,
    paddingRight: 0,
  },

  [breakpoints.desktopLarge]: {
    paddingTop: 64,
    maxWidth: 1160,
  },
});

const Spacer = styled.div({
  width: '100%',
  height: '100%',
  marginRight: -64,
  minWidth: 600,
  display: 'none',

  [breakpoints.desktopSmall]: {
    display: 'block',
  },
});

interface TildedImageWrapperProps {
  wide?: boolean;
}

const TildedImageWrapper = styled.div<TildedImageWrapperProps>(
  {
    width: '100%',
    height: '100%',
    minWidth: 724,
    maxWidth: 724,
    position: 'absolute',
    top: 0,
    right: 0,
    display: 'none',

    [breakpoints.desktopSmall]: {
      minWidth: 720,
      maxWidth: 720,
      transform: 'translateX(70px)',
      display: 'block',
    },

    '@media screen and (min-width: 1170px)': {
      minWidth: 660,
      maxWidth: 660,
      transform: 'translateX(0)',
    },

    [breakpoints.desktopLarge]: {
      minWidth: 750,
      maxWidth: 750,
    },

    [breakpoints.desktopHuge]: {
      minWidth: 1080,
      maxWidth: 1080,
    },
  },
  ({ wide }) =>
    !!wide && {
      minWidth: '700px !important',
      maxWidth: '700px !important',

      [breakpoints.desktopLarge]: {
        minWidth: '950px !important',
        maxWidth: '950px !important',
      },

      [breakpoints.desktopHuge]: {
        minWidth: '1150px !important',
        maxWidth: '1150px !important',
      },
    }
);

const MobileImageWrapper = styled.div({
  width: '100%',
  height: 'auto',
  maxHeight: 290,
  overflow: 'hidden',

  [breakpoints.landscapePhone]: {
    maxHeight: 450,
  },

  [breakpoints.desktopSmall]: {
    display: 'none',
  },
});

interface HeroSectionProps {
  background?: string;
  backgroundColor?: string;
  heroImageDesktop: ImageDataLike;
  heroImageMobile?: ImageDataLike;
  children: React.ReactNode;
  wide?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  background,
  backgroundColor,
  heroImageDesktop,
  heroImageMobile,
  children,
  wide = false,
}) => {
  const desktopImage = getImage(heroImageDesktop);
  const mobileImage = heroImageMobile ? getImage(heroImageMobile) : null;

  return (
    <HeroRoot
      id={'hero-root'}
      background={background}
      backgroundColor={backgroundColor}
    >
      <HeroContent>
        <TextContainer id={'hero-text'}>{children}</TextContainer>
        <Spacer />
      </HeroContent>

      {!!mobileImage && (
        <MobileImageWrapper>
          <GatsbyImage image={mobileImage} alt="" />
        </MobileImageWrapper>
      )}
      <TildedImageWrapper wide={wide}>
        <GatsbyImage
          image={desktopImage}
          objectPosition="left center"
          loading="eager"
          style={{ width: '100%', height: '100%' }}
          alt=""
        />
      </TildedImageWrapper>
    </HeroRoot>
  );
};

export default HeroSection;
