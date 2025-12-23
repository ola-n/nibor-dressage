import React from 'react';
import { graphql, PageProps } from 'gatsby';
import { CartingLandingPageConnected, CartingPageData } from '../carting/pages';

const CartingPage: React.FC<PageProps<CartingPageData>> = ({ data }) => {
  return <CartingLandingPageConnected data={data} />;
};

export default CartingPage;

export const query = graphql`
  query CartingLandingPageQuery {
    heroImageDesktop: file(relativePath: { eq: "hero-images/temp-hero-carting.png" }) {
      ...fragmentDesktop
    }
    heroImageMobile: file(
      relativePath: { eq: "hero-images/carting-low-res.jpg" }
    ) {
      ...fragmentMobile
    }
  }
`;
