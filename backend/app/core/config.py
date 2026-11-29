import os
from dotenv import load_dotenv

load_dotenv()

APP_ENV = os.getenv("APP_ENV", "production").lower()
DATABASE_URL = os.getenv("DATABASE_URL", "")
JWT_SECRETO = os.getenv("JWT_SECRETO", "")
JWT_ALGORITHM = "HS256"
JWT_HORAS_EXPIRACAO = int(os.getenv("JWT_HORAS_EXPIRACAO", "8"))
CODIGO_CONVITE_PROFESSOR = os.getenv("CODIGO_CONVITE_PROFESSOR", "")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
CORS_ORIGINS = [origem.strip() for origem in FRONTEND_URL.split(",") if origem.strip()]


def obter_database_url() -> str:
    url = DATABASE_URL.strip()
    if not url and APP_ENV == "development":
        url = "sqlite:///./corretoredu.db"
    if not url:
        raise RuntimeError("Configure DATABASE_URL com uma conexão PostgreSQL.")
    if url.startswith("postgres://"):
        return url.replace("postgres://", "postgresql+psycopg://", 1)
    if url.startswith("postgresql://"):
        return url.replace("postgresql://", "postgresql+psycopg://", 1)
    return url


def validar_configuracao() -> None:
    if not JWT_SECRETO:
        raise RuntimeError("Configure JWT_SECRETO no arquivo .env ou nas variáveis de ambiente.")

    if APP_ENV != "development" and (not DATABASE_URL or DATABASE_URL.startswith("sqlite")):
        raise RuntimeError("Configure DATABASE_URL com a conexão PostgreSQL de produção.")

    if APP_ENV == "production" and len(JWT_SECRETO) < 32:
        raise RuntimeError("JWT_SECRETO precisa ter pelo menos 32 caracteres em produção.")
