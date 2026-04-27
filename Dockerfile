FROM nginx:1.27-alpine

# Static site assets
COPY index.html styles.css script.js robots.txt sitemap.xml /usr/share/nginx/html/

# Custom nginx config (gzip + cache + SPA-friendly fallback)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
