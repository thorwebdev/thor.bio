FROM denoland/deno:alpine-2.1.4

ARG GIT_REVISION
ENV DENO_DEPLOYMENT_ID=${GIT_REVISION}
ENV PORT=8080

WORKDIR /app
RUN chown deno:deno /app

USER deno

# Copy dependency config first to leverage Docker layer caching
COPY --chown=deno:deno deno.json import_map.json ./
COPY --chown=deno:deno . .

# Cache dependencies and pre-build Fresh islands ahead of time for fast cold starts
RUN deno cache main.ts && deno task build

EXPOSE 8080

CMD ["run", "-A", "main.ts"]
