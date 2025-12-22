import { graphql } from 'gatsby';

export const fragmentDesktop = graphql`
  fragment fragmentDesktop on File {
    childImageSharp {
      gatsbyImageData(width: 1100, quality: 90, placeholder: BLURRED)
    }
  }
`;

export const fragmentMobile = graphql`
  fragment fragmentMobile on File {
    childImageSharp {
      gatsbyImageData(width: 764, quality: 90, placeholder: BLURRED)
    }
  }
`;
