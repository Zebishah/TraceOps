FROM python:3.12-slim

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_NO_DEV=1 \
    PORT=8000

COPY pyproject.toml uv.lock README.md ./
COPY src/ ./src/

RUN uv sync --frozen --no-dev --no-editable

COPY alembic.ini ./alembic.ini
COPY migrations/ ./migrations/

EXPOSE 8000

CMD ["sh", "-c", "uv run --no-sync uvicorn ops_pilot.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
