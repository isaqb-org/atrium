# Layout proposals for isaqb.org (atrium#12, atrium#18).
# The build needs the private snapshot as a named build context "content":
#   docker build --build-context content=../../../sandbox/existing-site-2612 -t isaqb-proposals .
# `make up` does this for you. Don't push the image to a registry: it contains the snapshot.
FROM node:22-alpine AS build
WORKDIR /app/proposals
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY --from=content content /app/content/content
COPY --from=content data /app/content/data
COPY --from=content assets /app/content/assets
COPY . .
ENV CONTENT_DIR=/app/content
RUN npm run build

FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/proposals/dist /usr/share/nginx/html
EXPOSE 80
