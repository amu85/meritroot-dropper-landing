# Meritroot Dropper Landing Page - Nginx Configuration

To host this on **dropper.meritroot.com**, use the following Nginx configuration.

## 1. Nginx Config File
Create a file at \`/etc/nginx/sites-available/dropper.meritroot.com\`:

\`\`\`nginx
server {
    listen 80;
    server_name dropper.meritroot.com;

    # Gzip compression
    gzip on;
    gzip_proxied any;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    location / {
        proxy_pass http://localhost:3010; # Next.js app port
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
\`\`\`

## 2. Enable the Site
\`\`\`bash
sudo ln -s /etc/nginx/sites-available/dropper.meritroot.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

## 3. Deployment Steps
1. SSH into the VPS.
2. Clone this project or copy it.
3. Run:
   \`\`\`bash
   npm install
   npm run build
   # Use PM2 to keep it running
   pm2 start npm --name "dropper-landing" -- start
   \`\`\`
