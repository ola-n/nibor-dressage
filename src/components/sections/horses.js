// @flow
import React from 'react';
import styled from '@emotion/styled';
import { Link, useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import { breakpoints, spacing } from '@spec/ui-spec';
import { easeOut500 } from '@spec/animations';
import { colors } from '@spec/colors/';
import routes from '../../routes';

import { Banner, MainContainer } from '@components/Grid';
import { Display3, Body1 } from '@components/Typography';
import { Button } from '../Button';

const Root = styled(Banner)({
  backgroundColor: colors.primary_white,
  color: colors.primary_blue,
  position: 'relative',
});

const HorseMC = styled(MainContainer)({
  paddingBottom: 12,

  [breakpoints.tablet]: {
    paddingBottom: 24,
  },
  [breakpoints.desktopSmall]: {
    paddingBottom: 32,
  },
  [breakpoints.desktopLarge]: {
    paddingBottom: 48,
  },
});

const MainGrid = styled.div({
  display: 'grid',
  gridColumnGap: '25px',
  gridRowGap: '15px',
  gridTemplateColumns: '1fr',

  [breakpoints.desktopSmall]: {
    gridColumnGap: 0,
    gridRowGap: '15px',
    gridTemplateColumns: '1fr 1.4fr',
  },
  [breakpoints.desktopLarge]: {
    gridColumnGap: '65px',
  },
});

const HorseGrid = styled.div({
  display: 'grid',
  gridColumnGap: '15px',
  gridTemplateColumns: '1fr 1fr 1fr',
});

const ImageWrapper = styled.div({
  display: 'none',

  [breakpoints.desktopSmall]: {
    transform: 'translateY(-50px)',
    minWidth: 400,
    display: 'block',
  },
});

const ThumbWrapper = styled.div({
  transition: `transform 200ms ${easeOut500}`,
  maxWidth: 122,
  height: 'auto',

  [breakpoints.landscapePhone]: {
    maxWidth: 300,
  },

  [breakpoints.desktopSmall]: {
    maxWidth: 200,
  },
});

const HorseContent = styled.div({
  paddingTop: 30,
  paddingBottom: 50,
  paddingLeft: 0,

  [breakpoints.desktopSmall]: {
    paddingTop: 40,
    paddingLeft: 50,
  },
  [breakpoints.desktopLarge]: {
    paddingTop: 60,
    paddingLeft: 20,
  },
});

export const HorsesSection = () => {
  const data = useStaticQuery(graphql`
    query {
      horsesImage: file(relativePath: { eq: "flygfoto/hagar.jpg" }) {
        childImageSharp {
          gatsbyImageData(width: 593, placeholder: BLURRED)
        }
      }
      thumb1: file(relativePath: { eq: "hastar/thumb1.jpg" }) {
        childImageSharp {
          gatsbyImageData(width: 330, placeholder: BLURRED)
        }
      }
      thumb2: file(relativePath: { eq: "hastar/thumb2.jpg" }) {
        childImageSharp {
          gatsbyImageData(width: 330, placeholder: BLURRED)
        }
      }
      thumb3: file(relativePath: { eq: "hastar/thumb3.jpg" }) {
        childImageSharp {
          gatsbyImageData(width: 330, placeholder: BLURRED)
        }
      }
    }
  `);

  const horsesImage = getImage(data.horsesImage);
  const thumb1 = getImage(data.thumb1);
  const thumb2 = getImage(data.thumb2);
  const thumb3 = getImage(data.thumb3);

  return (
    <Root>
      <HorseMC>
        <MainGrid>
          <ImageWrapper>
            <GatsbyImage image={horsesImage} alt="" />
          </ImageWrapper>

          <HorseContent>
            <Display3>Våra hästar</Display3>
            <HorseGrid>
              <Link to={routes.HORSES}>
                <ThumbWrapper>
                  <GatsbyImage image={thumb1} alt="" />
                </ThumbWrapper>
              </Link>
              <Link to={routes.HORSES}>
                <ThumbWrapper>
                  <GatsbyImage image={thumb2} alt="" />
                </ThumbWrapper>
              </Link>
              <Link to={routes.HORSES}>
                <ThumbWrapper>
                  <GatsbyImage image={thumb3} alt="" />
                </ThumbWrapper>
              </Link>
            </HorseGrid>
            <Body1 mt={spacing.s} mb={spacing.m}>
              Vi har valt att satsa på PRE-hästar med extra hög kvalité både
              gällande hållbarhet och ridbarhet. Hästarna är väl uppfödda på
              stora kuperade ytor, röntgade och gås regelbundet igenom av
              veterinär och equiterapeut.
            </Body1>

            <Button to={routes.HORSES}>Se alla våra hästar</Button>
          </HorseContent>
        </MainGrid>
      </HorseMC>
    </Root>
  );
};

export default HorsesSection;
