/** @type {import('next').NextConfig} */
const nextConfig = {
  // Izinkan akses dev server lewat IP network (mis. dari HP / perangkat lain di LAN),
  // agar script JS dev tidak diblokir cross-origin (penyebab tombol & favorit tidak jalan).
  allowedDevOrigins: ["172.16.0.2"],
};

export default nextConfig;
