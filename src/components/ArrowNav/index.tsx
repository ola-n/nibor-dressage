import React, { ReactNode, ReactElement } from 'react';
import { space } from 'styled-system';
import styled from '@emotion/styled';

import { spacing, breakpoints } from '@spec/ui-spec';
import { colors } from '@spec/colors/';
import chevron from '@images/common/chevron.svg';

import { Subhead } from '@components/Typography';

const Nav = styled('nav')(space, {
  img: {
    paddingRight: 6,
    paddingLeft: 6,
    transform: 'translateY(1px)',
  },
});

const ArrowText = styled(Subhead)({
  fontSize: 16,
  lineHeight: 1.5,

  [breakpoints.desktopSmall]: { fontSize: 17 },
  [breakpoints.desktopLarge]: { fontSize: 20 },

  '& h3': {
    fontSize: 16,
    display: 'inline',

    [breakpoints.desktopSmall]: { fontSize: 17 },
    [breakpoints.desktopLarge]: { fontSize: 20 },
  },
});

interface Props {
  items: ReactElement[];
  children?: ReactNode;
}

class ArrowNav extends React.Component<Props> {
  render() {
    const { items, children } = this.props;

    return (
      <Nav>
        <Nav my={spacing.m}>
          <ArrowText color={colors.primary_blue} mb={0}>
            {items &&
              items.map((item, i) => {
                return (
                  <span key={'link-' + i}>
                    <item.type {...item.props} />
                    {i < items.length - 1 && <img src={chevron} alt="" />}
                  </span>
                );
              })}
            {children}
          </ArrowText>
        </Nav>
      </Nav>
    );
  }
}

export default ArrowNav;

