FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DOWNLOAD_DIR=/tmp/linkora-downloads \
    PORT=8080 \
    PATH="/usr/local/bin:$PATH"

RUN apt-get update \
    && apt-get install -y --no-install-recommends ffmpeg curl unzip ca-certificates squid supervisor \
    && rm -rf /var/lib/apt/lists/* \
    && curl -fsSL https://deno.land/install.sh | DENO_INSTALL=/usr/local sh

WORKDIR /app
COPY requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY app ./app
COPY squid.conf /etc/squid/squid.conf
COPY supervisord.conf /etc/supervisor/conf.d/linkora.conf
COPY supervisord-main.conf /etc/supervisor/supervisord.conf
COPY tests/egress_proxy_smoke.sh /usr/local/bin/linkora-egress-smoke
RUN chmod 0755 /usr/local/bin/linkora-egress-smoke \
    && python -m compileall -q app \
    && squid -k parse -f /etc/squid/squid.conf \
    && useradd --create-home --uid 10001 linkora \
    && mkdir -p /tmp/linkora-downloads \
    && chown -R linkora:linkora /app /tmp/linkora-downloads

EXPOSE 8080
CMD ["/usr/bin/supervisord", "-n", "-c", "/etc/supervisor/supervisord.conf"]
