import React from 'react';
import { graphql, PageProps } from 'gatsby';
import { HorsesLandingPage, HorsesPageData } from '../horses/pages';

const HorsesPage: React.FC<PageProps<HorsesPageData>> = ({ data }) => {
  return <HorsesLandingPage data={data} />;
};

export default HorsesPage;

export const query = graphql`
  query HorsesLandingPageQuery {
    heroImageDesktop: file(relativePath: { eq: "hero-images/temp-hero.png" }) {
      ...fragmentDesktop
    }
    heroImageMobile: file(
      relativePath: { eq: "hero-images/decidido-low-res.jpg" }
    ) {
      ...fragmentMobile
    }
    articles: allMarkdownRemark(
      filter: { frontmatter: { layout: { eq: "blog" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          id
          html
          excerpt(pruneLength: 380)
          frontmatter {
            title
            date
            slug
            path
            layout
            intro
            categoryLabel
            categorySlug
            image {
              childImageSharp {
                gatsbyImageData(width: 327, height: 202, placeholder: BLURRED)
              }
            }
          }
        }
      }
    }
  }
`;
