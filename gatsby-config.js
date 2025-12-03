/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    description: 'Smart digital business cards for business owners and networkers',
    siteUrl: `https://docanise.com`,
    title: 'Docanise',
    image: '/src/images/docanise-logo.png'
  },
  plugins: [
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    {
      resolve: `gatsby-plugin-s3`,
      options: {
        bucketName: "docanisewebsitehosting",
        protocol: "https",
        hostname: "docanise.com",
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Docanise`,
        short_name: `Docanise`,
        display: `standalone`,
        icon: `src/images/docanise-logo.png`,
        
      }
    },
    // {
    //   resolve: `gatsby-plugin-google-gtag`,
    //   options: {
    //     // You can add multiple tracking ids and a pageview event will be fired for all of them.
    //     trackingIds: [
    //       "G-K4DQV71KBH"
    //     ],
    //     // This object gets passed directly to the gtag config command
    //     // This config will be shared across all trackingIds
    //     // This object is used for configuration specific to this plugin
    //     pluginConfig: {
    //       // Puts tracking script in the head instead of the body
    //       head: true
    //     }
    //   }
    // }
  ]
}
