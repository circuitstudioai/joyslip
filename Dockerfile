FROM node:22-bookworm-slim
WORKDIR /app
COPY . .
RUN npm ci --ignore-scripts && mkdir -p /data && chown node:node /data
ENV JOYSLIP_HOME=/data
USER node
VOLUME /data
CMD ["npm", "run", "start", "--workspace", "@joyslip/bot"]
