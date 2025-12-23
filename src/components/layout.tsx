import React, { useState, useEffect, ReactNode } from 'react';
import Helmet from 'react-helmet';
import styled from '@emotion/styled';
import { Global, css } from '@emotion/react';

import { getScrollBarWidth } from '../utils/getScrollBarWidth';
import config from '../config/siteConfig';
import { useSiteContext, SiteSection } from '../state/SiteContext';

/* Components */
import Navbar from './Navbar';
import Footer from './Footer';

/* CSS */
import '../styling/normalize.css';
import '../styling/global.css';
import '../styling/animations.css';

const scrollbarWidth = getScrollBarWidth();

const globalStyles = css`
  .no-scroll {
    overflow: hidden !important;
    margin-right: ${scrollbarWidth}px;
  }
  .pad-for-removed-scrollbar {
    padding-right: ${scrollbarWidth}px;
  }
`;

const Root = styled('div')({
  minHeight: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  position: 'relative',
});

interface Props {
  section?: SiteSection;
  children?: ReactNode;
}

const Layout = ({ section, children }: Props) => {
  const [navMenuOpen, setOpen] = useState(false);
  const { setSection } = useSiteContext();

  useEffect(() => {
    if (section) {
      setSection(section);
    }
  }, [section, setSection]);

  function toggleNavMenu() {
    setOpen(!navMenuOpen);
  }

  return (
    <Root>
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;500&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <body className={navMenuOpen ? 'no-scroll' : ''} />
        <html lang={config.siteLang} />
      </Helmet>
      <Global styles={globalStyles} />
      <Navbar navMenuOpen={navMenuOpen} setOpen={toggleNavMenu} />
      <main>{children}</main>
      <Footer />
    </Root>
  );
};

export default Layout;

