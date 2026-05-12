# 🚀 Deployment Guide

## Deploy Your Cinematic Website

This guide covers deploying to multiple platforms with production-ready optimizations.

---

## 📋 Pre-Deployment Checklist

- [ ] Run `npm run build` - verify no errors
- [ ] Test: `npm run preview`
- [ ] Update favicon (if needed)
- [ ] Update meta tags in `index.html`
- [ ] Update contact info (email, phone)
- [ ] Compress images for production
- [ ] Test on mobile devices
- [ ] Check SEO metadata
- [ ] Update sitemap (if needed)
- [ ] Test analytics integration

---

## 🔨 Build Optimization

### Production Build
```bash
npm run build
```

Output: `dist/` folder (ready to deploy)

### Build Stats
```
dist/index.html           ~3.5KB
dist/js/index.*.js        ~500KB (minified)
dist/js/HeroScene.*.js    ~300KB (Three.js)
```

### Optimization Tips
```bash
# Analyze bundle size
npm install -D rollup-plugin-visualizer

# Then in vite.config.js:
import { visualizer } from 'rollup-plugin-visualizer';

plugins: [
  react(),
  visualizer(),
]

# Run build to generate stats.html
```

---

## 🌐 Vercel (Recommended)

### Easy 1-Click Deploy

#### Option 1: Git Integration
1. Push code to GitHub/GitLab
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Vite
6. Click "Deploy"

#### Option 2: CLI Deploy
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
# Follow prompts
```

### Vercel Configuration
```javascript
// vercel.json (optional)
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "VITE_API_URL": "https://api.example.com"
  }
}
```

### Environment Variables
```bash
vercel env add VITE_API_URL
# Enter your API URL
```

### Custom Domain
1. Go to Project Settings
2. Domains → Add
3. Enter your domain
4. Follow DNS instructions
5. Wait for SSL (auto-configured)

---

## 🌍 Netlify

### Deploy Process

#### Option 1: Git-based
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git"
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy

#### Option 2: Drag & Drop
```bash
# Build locally
npm run build

# Then drag `dist` folder to Netlify
```

#### Option 3: CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

### Netlify Configuration
```toml
# netlify.toml
[build]
command = "npm run build"
publish = "dist"

[build.environment]
NODE_VERSION = "16"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200

[[headers]]
for = "/*"
[headers.values]
X-Frame-Options = "DENY"
X-Content-Type-Options = "nosniff"
```

### Custom Domain
1. Domain settings → Custom domains
2. Add domain
3. Update DNS records
4. SSL auto-provisioned

---

## 🏠 Traditional Hosting (cPanel, etc.)

### Upload Files

1. **Connect via FTP/SFTP**
```bash
# Using FTP client (FileZilla, WinSCP, etc.)
# Or command line:
sftp user@your-server.com
put -r dist/* public_html/
```

2. **Create .htaccess** (for Apache)
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

3. **Create web.config** (for IIS)
```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="SPA">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
```

4. **nginx Configuration**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

---

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
# Build stage
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:16-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Docker Compose
```yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=https://api.example.com
```

### Build & Run
```bash
# Build image
docker build -t sevvelx-web .

# Run container
docker run -p 3000:3000 sevvelx-web

# Or with docker-compose
docker-compose up
```

---

## ☁️ AWS S3 + CloudFront

### Setup S3 Bucket
```bash
# Create bucket
aws s3 mb s3://sevvelx-web --region us-east-1

# Enable static website hosting
aws s3 website s3://sevvelx-web \
  --index-document index.html \
  --error-document index.html

# Set bucket policy
aws s3api put-bucket-policy --bucket sevvelx-web \
  --policy file://policy.json
```

### Bucket Policy (policy.json)
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::sevvelx-web/*"
    }
  ]
}
```

### Deploy with AWS CLI
```bash
# Sync dist folder
aws s3 sync dist/ s3://sevvelx-web/ \
  --delete \
  --cache-control max-age=31536000

# Invalidate CloudFront
aws cloudfront create-invalidation \
  --distribution-id E1234ABCD \
  --paths "/*"
```

---

## ⚡ Performance Optimization

### Enable Compression
```bash
# Check if gzip enabled
curl -I https://your-site.com | grep encoding

# Enable in .htaccess
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/plain
  AddOutputFilterByType DEFLATE text/html
  AddOutputFilterByType DEFLATE text/xml
  AddOutputFilterByType DEFLATE text/css
  AddOutputFilterByType DEFLATE text/javascript
  AddOutputFilterByType DEFLATE application/xml
  AddOutputFilterByType DEFLATE application/xhtml+xml
  AddOutputFilterByType DEFLATE application/rss+xml
  AddOutputFilterByType DEFLATE application/javascript
  AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
```

### Browser Caching
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html A3600
  ExpiresByType text/css A31536000
  ExpiresByType application/javascript A31536000
  ExpiresByType image/jpeg A31536000
  ExpiresByType image/png A31536000
  ExpiresByType image/svg+xml A31536000
</IfModule>
```

### Image Optimization
```bash
# Install ImageMagick or use online tools
mogrify -quality 85 public/images/*.jpg
optipng -o2 public/images/*.png
cwebp public/images/*.jpg -o public/images/*.webp
```

---

## 🔐 Security Headers

### HTTPS Requirement
- [ ] SSL certificate (free via Let's Encrypt)
- [ ] Auto-redirect HTTP → HTTPS
- [ ] HSTS enabled

### Security Headers
```apache
Header set X-Frame-Options "DENY"
Header set X-Content-Type-Options "nosniff"
Header set X-XSS-Protection "1; mode=block"
Header set Referrer-Policy "strict-origin-when-cross-origin"
Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
```

### CORS Headers (if needed)
```apache
Header set Access-Control-Allow-Origin "*"
Header set Access-Control-Allow-Methods "GET, POST, OPTIONS"
Header set Access-Control-Allow-Headers "Content-Type"
```

---

## 📊 Monitoring & Analytics

### Add Google Analytics
```html
<!-- In index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Sentry (Error Tracking)
```bash
npm install @sentry/react @sentry/tracing
```

```javascript
// In main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

---

## ✅ Post-Deployment

### Verification Checklist
- [ ] Site loads on desktop & mobile
- [ ] All animations work smoothly
- [ ] Images load properly
- [ ] Forms are functional
- [ ] Links work correctly
- [ ] SSL certificate valid
- [ ] Performance: PageSpeed score 90+
- [ ] Analytics configured
- [ ] Error tracking enabled

### Monitor Performance
```bash
# Test with Lighthouse
npm install -g @lhci/cli@latest
lhci autorun

# Or use online tools:
# - PageSpeed Insights
# - GTmetrix
# - WebPageTest
```

---

## 🔄 Continuous Deployment

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-netlify@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 💰 Cost Estimates

| Platform | Cost | Best For |
|----------|------|----------|
| **Vercel** | Free tier + $20/mo | Professional apps |
| **Netlify** | Free + $19/mo | Static sites |
| **GitHub Pages** | Free | Portfolio/demo |
| **AWS S3 + CloudFront** | ~$0.50-2/mo | High traffic |
| **Traditional Hosting** | $5-15/mo | Simple setup |

---

## 🆘 Troubleshooting

### Blank Page After Deploy
- Check browser console for errors
- Verify build completed successfully
- Check server 404 routing
- Enable SPA routing (.htaccess/web.config)

### Animations Not Working
- Check WebGL support
- Verify Three.js files loaded
- Check for console errors
- Test on different browser

### Slow Load Times
- Enable compression
- Optimize images
- Use CDN
- Check CSS/JS size
- Enable caching headers

### CORS Errors
- Add CORS headers
- Check origin headers
- Verify API endpoints
- Test on same domain first

---

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [AWS Docs](https://docs.aws.amazon.com/s3)
- [Docker Docs](https://docs.docker.com)
- [Nginx Docs](https://nginx.org/en/docs/)

---

**Ready to deploy! 🚀**

Choose your preferred platform and follow the steps above. 

For questions: hello@sevvelx.io
