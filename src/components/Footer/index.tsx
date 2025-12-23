import React from 'react';
import { Link } from 'gatsby';
import styled from '@emotion/styled';
import { space } from 'styled-system';

import { spacing, breakpoints } from '@spec/ui-spec';
import { colors } from '@spec/colors/';
import { useSiteContext } from '../../state/SiteContext';

import horseLogo from '@images/logo/nibor-footer.svg';
import kartLogo from '../../carting/assets/kart.png';
import { MainContainer } from '@components/Grid';
import { Display4, Body2, Body3 } from '@components/Typography';

const FooterRoot = styled.footer(
  {
    display: 'flex',
    flexShrink: 0,
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'flex-end',
    width: '100%',
    backgroundColor: colors.secondary_grey_200,
  },
  space
);
const FooterContent = styled(MainContainer)({
  width: '100%',
});

const Row = styled.div(
  {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',

    [breakpoints.tablet]: {
      flexDirection: 'row',
    },
  },
  space
);

const Row2 = styled.div(
  {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',

    [breakpoints.desktopSmall]: {
      flexDirection: 'row',
    },
  },
  space
);

const NavigationRow = styled.div({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginBottom: 16,

  [breakpoints.tablet]: {
    marginBottom: 0,
  },
});

const ContactCol = styled.div({
  display: 'flex',
  flexDirection: 'column',
  order: 1,
  marginBottom: 12,

  [breakpoints.tablet]: { order: 0, flexDirection: 'row', marginBottom: 0 },
});
const ColumnLogo = styled.div(
  {
    display: 'inline-block',
    order: 0,
    marginBottom: 32,

    [breakpoints.tablet]: { order: 1, marginBottom: 0 },
  },
  space
);
const Column = styled.div({ display: 'inline-block' }, space);

const Logo = styled('img')({
  margin: 0,
});

const KartLogo = styled.div<{ iconUrl: string }>(({ iconUrl }) => ({
  margin: 0,
  width: 60,
  height: 60,
  background: '#ea9624',
  maskImage: `url(${iconUrl})`,
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskImage: `url(${iconUrl})`,
  WebkitMaskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
}));

const FooterLink = styled(Link)(
  {
    color: colors.secondary_grey_800,
    textDecoration: 'none',
    marginRight: 16,
    lineHeight: '24px',
    fontSize: 12,

    '&:hover': {
      color: colors.primary_yellow,
    },

    [breakpoints.desktopSmall]: {
      fontSize: 14,
    },
  },
  space
);

const TextLink = styled.a(
  {
    color: colors.primary_blue,
    textDecoration: 'none',
    marginRight: 16,

    '&:hover': {
      color: colors.primary_yellow,
    },
  },
  space
);

const FooterComponent = () => {
  const { navLinks, section } = useSiteContext();
  const isCarting = section === 'carting';

  return (
    <FooterRoot py={spacing.m}>
      <FooterContent>
        <Row pb={spacing.m}>
          <ContactCol>
            <Column pr={spacing.m} mb={spacing.s}>
              <Display4 mb={'2px'} color={colors.primary_blue}>
                Kontakta oss
              </Display4>
              <Body2 color={colors.tertiary_blue} style={{ marginBottom: 2 }}>
                <TextLink href={`mailto:${isCarting ? 'robin' : 'mika'}@nibor.se`}>
                  {isCarting ? 'robin' : 'mika'}@nibor.se
                </TextLink>
              </Body2>
              <Body2 color={colors.tertiary_blue} style={{ marginBottom: 2 }}>
                <TextLink href={isCarting ? 'tel:+46706984733' : 'tel:+46707178917'}>
                  {isCarting ? '0706 - 98 47 33' : '0707 - 17 89 17'}
                </TextLink>
              </Body2>
            </Column>
            <Column>
              <Display4 color={colors.primary_blue} mb={'2px'}>
                Adress
              </Display4>
              <Body2 color={colors.tertiary_blue} style={{ marginBottom: 2 }}>
                {isCarting ? 'Nibor Karting' : 'Nibor Dressage PRE'}
              </Body2>
              <Body2 color={colors.tertiary_blue} style={{ marginBottom: 2 }}>
                {isCarting ? 'Gränskullavägen 5' : 'Gränskullavägen 7'}
              </Body2>
              <Body2
                color={colors.tertiary_blue}
                style={{ margin: 0, marginBottom: 2 }}
              >
                218 75 Tygelsjö
              </Body2>
            </Column>
          </ContactCol>
          <ColumnLogo>
            {isCarting ? (
              <KartLogo iconUrl={kartLogo} />
            ) : (
              <Logo src={horseLogo} />
            )}
          </ColumnLogo>
        </Row>

        <Row2>
          <NavigationRow>
            {navLinks.map((link) => (
              <FooterLink key={link.route} to={link.route}>
                {link.label}
              </FooterLink>
            ))}
          </NavigationRow>
          <Column>
            <Body3 color={colors.secondary_grey_800}>
              © {new Date().getFullYear()} Alla rättigheter förbehållna.
            </Body3>
          </Column>
        </Row2>
      </FooterContent>
    </FooterRoot>
  );
};

export default FooterComponent;

