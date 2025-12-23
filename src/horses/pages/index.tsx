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
import { HorsesSection } from '@components/sections/horses';
import News from '@components/sections/news';
import { Display1, Intro } from '@components/Typography';
import ForSale from '@components/sections/ForSale';
import { LatestResults } from '@components/sections/results';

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

export interface ArticleNode {
  node: {
    id: string;
    html: string;
    excerpt: string;
    frontmatter: {
      title: string;
      date: string;
      slug: string;
      path: string;
      layout: string;
      intro: string;
      categoryLabel: string;
      categorySlug: string;
      image: ImageDataLike;
    };
  };
}

export interface HorsesPageData {
  heroImageDesktop: ImageDataLike;
  heroImageMobile: ImageDataLike;
  articles: {
    edges: ArticleNode[];
  };
}

interface StateProps {
  currentPage: string;
}

interface DispatchProps {
  setActivePage: typeof setActivePage;
}

export type HorsesLandingPageProps = StateProps & DispatchProps & {
  data: HorsesPageData;
};

const HorsesLandingPageComponent: React.FC<HorsesLandingPageProps> = ({ setActivePage, currentPage, data }) => {
  useEffect(() => {
    if (currentPage !== routes.HORSES_HOME) {
      setActivePage(routes.HORSES_HOME);
    }
  }, [currentPage, setActivePage]);

  const { heroImageDesktop, heroImageMobile, articles } = data;
  const firstArticles = articles.edges.slice(0, 8);

  return (
    <Layout page={routes.HORSES_HOME} section="horses">
      <SEO title="Hem - Hästar" />
      <HeroSection
        background={niborHorizontalGradient}
        heroImageDesktop={heroImageDesktop}
        heroImageMobile={heroImageMobile}
      >
        <HeroContent>
          <Header mb={spacing.m} color={colors.primary_yellow}>
            PRE med kvalité
          </Header>
          <Lead>
            Nibor Dressage PRE drivs av Mika Nordström som satsar på att få
            fram konkurrenskraftiga PRE-hästar för dressyrsporten. Hästarna
            har bästa möjliga blodslinjer framtagna för såväl hållbarhet som
            gångarter och utstrålning.
          </Lead>
          <Lead mb={spacing.t}>
            Vår anläggning finns i Tygelsjö, utanför Malmö.
          </Lead>
        </HeroContent>
      </HeroSection>
      <HorsesSection />
      <News firstArticles={firstArticles} />
      <ForSale />
      <LatestResults />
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

export const HorsesLandingPage = connect(mapStateToProps, mapDispatchToProps)(HorsesLandingPageComponent);
