import React, { useEffect } from 'react';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { space, SpaceProps } from 'styled-system';
import styled from '@emotion/styled';
import { ImageDataLike } from 'gatsby-plugin-image';

import { setActivePage } from '@state/navigation/actions';
import { niborHorizontalGradient, colors } from '@spec/colors/';
import { spacing, breakpoints } from '@spec/ui-spec';
import routes from '../../routes';

import Layout from '@components/layout';
import SEO from '@components/seo';
import { HeroSection } from '@components/sections/hero';
import { Display1, Intro } from '@components/Typography';

const HeroContent = styled.div({
  [breakpoints.desktopSmall]: {
    paddingBottom: 30,
  },
});

const Header = styled(Display1)<SpaceProps>({
  maxWidth: 441,

  '@media screen and (min-width: 1170px)': {
    maxWidth: 'none',
  },
});

const Lead = styled(Intro)<SpaceProps>(
  {
    minWidth: 'auto',

    [breakpoints.desktopSmall]: {
      minWidth: 441,
    },
  },
  space
);

export interface CartingPageData {
  heroImageDesktop: ImageDataLike;
  heroImageMobile: ImageDataLike;
}

interface StateProps {
  currentPage: string;
}

interface DispatchProps {
  setActivePage: typeof setActivePage;
}

type Props = StateProps & DispatchProps & {
  data: CartingPageData;
};

const CartingLandingPage: React.FC<Props> = ({ setActivePage, currentPage, data }) => {
  useEffect(() => {
    if (currentPage !== routes.CARTING_HOME) {
      setActivePage(routes.CARTING_HOME);
    }
  }, [currentPage, setActivePage]);

  const { heroImageDesktop, heroImageMobile } = data;

  return (
    <Layout section="carting">
      <SEO title="Hem - Gokart" />
      <HeroSection
        background={niborHorizontalGradient}
        heroImageDesktop={heroImageDesktop}
        heroImageMobile={heroImageMobile}
      >
        <HeroContent>
          <Header mb={spacing.m} color={colors.primary_yellow}>
            Gokart Racing
          </Header>
          <Lead>
            Välkommen till vår go kart-avdelning.
          </Lead>
          <Lead mb={spacing.t}>
            Mer information kommer snart!
          </Lead>
        </HeroContent>
      </HeroSection>
    </Layout>
  );
};

const mapStateToProps = (state: { navigation: { currentPage: string } }): StateProps => ({
  currentPage: state.navigation.currentPage,
});

const mapDispatchToProps = (dispatch: unknown): DispatchProps =>
  bindActionCreators(
    {
      setActivePage,
    },
    dispatch as Parameters<typeof bindActionCreators>[1]
  );

export const CartingLandingPageConnected = connect(mapStateToProps, mapDispatchToProps)(CartingLandingPage);

