FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production DATA_DIR=/var/lib/pyte HOST=0.0.0.0 PORT=3000
RUN mkdir -p /var/lib/pyte && chown node:node /var/lib/pyte
COPY --chown=node:node package.json server.mjs domain.mjs security.mjs social.mjs film.mjs ./
COPY --chown=node:node db/ db/
COPY --chown=node:node public/ public/
USER node
VOLUME ["/var/lib/pyte"]
EXPOSE 3000
CMD ["node","server.mjs"]
