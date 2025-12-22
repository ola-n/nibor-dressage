import React from 'react';
import styled from '@emotion/styled';

import { breakpoints } from '@spec/ui-spec';
import { colors } from '@spec/colors/';

const BurgerRoot = styled.div<{ open?: boolean; navMenuButton?: boolean }>(
  {
    position: 'relative',
    animationFillMode: 'forwards',
    zIndex: 100,
    display: 'block',

    [breakpoints.desktopSmall]: {
      display: 'none',
    },
  },
  ({ open, navMenuButton }) => {
    if (open && !navMenuButton) {
      return {
        [breakpoints.desktopLarge]: {
          animation: 'fade-hide-element 0.1s',
          animationFillMode: 'forwards',
        },
      };
    }
  },
  ({ navMenuButton }) => {
    if (navMenuButton) {
      return {
        display: 'none',

        [breakpoints.desktopLarge]: {
          display: 'block',
        },
      };
    }
  }
);

const StyledBurger = styled.button<{ open?: boolean }>({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-around',
  width: '2rem',
  height: '2rem',
  background: 'transparent',
  transition: 'opacity 0.3s linear',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  transform: 'rotate(180deg)',

  '&:focus': {
    outline: 'none',
  },

  ':hover div': {
    background: colors.primary_yellow,
  },
});

const lineProps = {
  width: '2rem',
  height: '0.25rem',
  background: colors.primary_white,
  borderRadius: 10,
  transition: 'all 0.3s linear',
  position: 'relative' as const,
  transformOrigin: 1,
};

const Line1 = styled.div<{ open?: boolean }>(lineProps, ({ open }) => {
  if (open) {
    return {
      transform: 'rotate(45deg)',
      background: colors.primary_blue,
    };
  }
});
const Line2 = styled.div<{ open?: boolean }>(lineProps, ({ open }) => {
  if (open) {
    return {
      opacity: 0,
      transform: 'translateX(20px)',
      background: colors.primary_blue,
    };
  }
});
const Line3 = styled.div<{ open?: boolean }>(lineProps, ({ open }) => {
  if (open) {
    return {
      transform: 'rotate(-45deg)',
      background: colors.primary_blue,
    };
  }
});

interface Props {
  navMenuOpen: boolean;
  setOpen: () => void;
  navMenuButton?: boolean;
}

const Burger = ({ navMenuOpen, setOpen, navMenuButton }: Props) => {
  return (
    <BurgerRoot open={navMenuOpen} navMenuButton={navMenuButton}>
      <StyledBurger open={navMenuOpen} onClick={() => setOpen()}>
        <Line1 open={navMenuOpen} />
        <Line2 open={navMenuOpen} />
        <Line3 open={navMenuOpen} />
      </StyledBurger>
    </BurgerRoot>
  );
};

export default Burger;

