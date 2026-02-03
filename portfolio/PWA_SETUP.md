/\*_ @type {import('next').NextConfig} _/
const withPWA = require('next-pwa')({
dest: 'public',
register: true,
skipWaiting: true,
disable: process.env.NODE_ENV === 'development',
});

module.exports = withPWA({
// Your existing Next.js config
});
