export const siteUrl = process.env.GATSBY_WEB_URL || 'https://www.nibor.se';

const config = {
  siteLang: 'sv',
  siteUrl, // Domain of your website without pathPrefix.
  themeColor: '#FFA62D', // Used for setting manifest and progress theme colors.
  backgroundColor: '#001350', // Used for setting manifest background color.

  applicationName: 'Nibor',
};

export default config;
