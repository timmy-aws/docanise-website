/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    siteUrl: `https://docanise.com`,
    title: 'Docanise'
  },
  plugins: [
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    {
      resolve: `gatsby-plugin-s3`,
      options: {
        bucketName: "docanisewebsitehosting",
      },
    },
  ],
}
