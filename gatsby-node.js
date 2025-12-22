const path = require(`path`);
const slugify = require('slugify');
const { createFilePath } = require('gatsby-source-filesystem');

// Inline routes since TypeScript file can't be required directly
const routes = {
  NEWS: '/nyheter/',
};

exports.onCreateNode = ({ node, getNode, actions }) => {
  const { createNodeField } = actions;

  if (node.internal.type === `MarkdownRemark`) {
    // Create slugs for blog entries
    let slug = createFilePath({ node, getNode });

    if (slug) {
      createNodeField({
        node,
        name: `slug`,
        value: slugify(slug, { lower: true }),
      });
    }

    // Create slugs for blog categories
    let categorySlug = node.frontmatter.categorySlug;

    if (categorySlug) {
      createNodeField({
        node,
        name: `categorySlug`,
        value: slugify(categorySlug, { lower: true }),
      });
    }

    // Create slugs for the horses page
    let horsesSlug = node.frontmatter.horsesSlug;

    if (horsesSlug) {
      createNodeField({
        node,
        name: `horsesSlug`,
        value: slugify(horsesSlug, { lower: true }),
      });
    }
  }
};

// Schema customization to handle image types properly
// This prevents errors when image fields are empty strings
// Reference: https://stackoverflow.com/questions/54292012/handle-empty-strings-as-image-paths-when-using-gatsby-transformer-sharp
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;
  const typeDefs = `
    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
    }
    type Frontmatter {
      images: [File] @fileByRelativePath
      coverImage: File @fileByRelativePath
      heroImage: File @fileByRelativePath
      image: File @fileByRelativePath
      decorations: String
      offsprings: String
    }
  `;
  createTypes(typeDefs);
};

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;

  // Gatsby 5 uses new sort syntax
  const result = await graphql(`
    query {
      blogPosts: allMarkdownRemark(
        filter: { frontmatter: { layout: { eq: "blog" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            id
            html
            frontmatter {
              date(formatString: "YYYY-MM-DD")
              layout
              slug
              path
              categorySlug
            }
            excerpt
            fields {
              slug
            }
          }
        }
      }
      horses: allMarkdownRemark(
        filter: { frontmatter: { layout: { eq: "horses" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            id
            html
            frontmatter {
              date(formatString: "YYYY-MM-DD")
              layout
              horsesSlug
              path
            }
            excerpt
            fields {
              horsesSlug
            }
          }
        }
      }
    }
  `);

  if (result.errors) {
    console.error('GraphQL query errors:', result.errors);
    return;
  }

  const data = result.data;

  if (!data) {
    console.error('No data to create pages with');
    return;
  }

  /************  Create news-pages ************/
  const blogTemplate = path.resolve(`./src/templates/blog-post.tsx`);
  const blogPosts = data.blogPosts.edges;

  blogPosts.forEach(({ node }, index) => {
    const {
      fields: { slug },
    } = node;

    // Since most recent (date) is first, "prev" is "next" and vice versa
    const next = index === 0 ? null : blogPosts[index - 1].node;
    const prev =
      index === blogPosts.length - 1 ? null : blogPosts[index + 1].node;

    createPage({
      path: node.frontmatter.path,
      component: blogTemplate,
      context: {
        prev,
        next,
        slug,
      },
    });
  });

  /************  Create category-pages ************/
  const blogCategoryTemplate = path.resolve(
    `./src/templates/blog-category-view.tsx`
  );
  const categories = blogPosts.reduce(
    (acc, current) => {
      acc.push(current.node.frontmatter.categorySlug);
      return acc;
    },
    [] // initial value
  );

  categories.forEach(category => {
    createPage({
      path: `${routes.NEWS}${category}`,
      component: blogCategoryTemplate,
      context: {
        categorySlug: category,
      },
    });
  });

  /************  Create horses-pages ************/
  const horseTemplate = path.resolve(`./src/templates/horses.tsx`);
  const horsesPosts = data.horses.edges;

  horsesPosts.forEach(({ node }) => {
    const {
      fields: { horsesSlug },
    } = node;

    createPage({
      path: node.frontmatter.path,
      component: horseTemplate,
      context: {
        horsesSlug,
      },
    });
  });
};
