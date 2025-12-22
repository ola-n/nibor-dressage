import { css } from '@emotion/react';

export const articleMaxWidth = 780;

export const maxContentWidth = css({
  maxWidth: articleMaxWidth,
});

// Used on blocks with a lot of text to make them more readable
export const articleWidthCenter = css({
  maxWidth: articleMaxWidth,
  marginLeft: 'auto',
  marginRight: 'auto',
});

export const centered = css({
  marginLeft: 'auto',
  marginRight: 'auto',
});
