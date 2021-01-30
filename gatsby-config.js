module.exports = {
  siteMetadata: {
    title: 'Nibor Dressage PRE',
    description:
      'PRE-hästar som matchas för att bli högklassiga sporthästar i dressyr. Hästar med bästa möjliga blodslinjer framtagna för såväl hållbarhet som gångarter och utstrålning.',
    author: 'mika@nibor.se',
    siteLang: 'sv',
    siteLocale: 'sv_SE',
    siteName: `Nibor Dressage PRE`,
  },
  plugins: [
    'gatsby-plugin-react-helmet',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'blog-entries',
        path: `${__dirname}/src/blog-entries`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'pages',
        path: `${__dirname}/src/pages`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'src',
        path: `${__dirname}/src/`,
      },
    },
    'gatsby-transformer-sharp',
    'gatsby-plugin-sharp',
    'gatsby-plugin-image',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Nibor Dressage PRE',
        short_name: 'Nibor',
        start_url: '/',
        background_color: '#001350',
        theme_color: '#FFA62D',
        display: 'browser',
        icon: 'src/images/logo/yellow-logo-no-text.svg',
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 1200,
              linkImagesToOriginal: true,
            },
          },
        ],
      },
    },
    `gatsby-plugin-netlify`,
    {
      resolve: 'gatsby-remark-copy-linked-files',
      options: {
        destinationDir: 'assets',
        ignoreFileExtensions: ['png', 'jpg', 'jpeg'],
      },
    },
    {
      resolve: 'gatsby-plugin-alias-imports',
      options: {
        alias: {
          '@src': 'src',
          '@components': 'src/components',
          '@images': 'src/images',
          '@pages': 'src/pages',
          '@spec': 'src/specification',
          '@state': 'src/state',
        },
        extensions: ['js'],
      },
    },
    {
      resolve: `gatsby-plugin-google-gtag`,
      options: {
        trackingIds: ['UA-154895558-1'],
      },
    },
  ],
};
