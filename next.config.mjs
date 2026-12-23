/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.talkmate.com.au' }],
        destination: 'https://talkmate.com.au/:path*',
        permanent: true,
      },
      {
        // Bare /receptionist has no content of its own (only /receptionist/[slug]).
        // Send anyone who lands here to the homepage's team section.
        source: '/receptionist',
        destination: '/industries',
        permanent: false,
      },
      {
        // Refer & Earn share links (talkmate.com.au/ref/<partner>). The trial
        // page records utm_source=partner in the tm_attr cookie, and the
        // portal credits that partner when the business signs up.
        source: '/ref/:slug',
        destination: '/trial?utm_source=partner&utm_medium=referral&utm_campaign=:slug',
        permanent: false,
      },
      {
        // The old demo booking page is replaced by the free trial page.
        source: '/demo',
        destination: '/trial',
        permanent: false,
      },
    ]
  },
  reactStrictMode: true,
}

export default nextConfig
