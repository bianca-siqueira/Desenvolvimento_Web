from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, redacoes
from app.core.config import CORS_ORIGINS, validar_configuracao


@asynccontextmanager
async def lifespan(app: FastAPI):
    validar_configuracao()
    yield


app = FastAPI(
    title="CorretorEdu API",
    description="API de autenticação, envio e correção transparente de redações.",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

app.include_router(auth.router)
app.include_router(redacoes.router)


@app.get("/", tags=["Status"])
def inicio():
    return {"mensagem": "API CorretorEdu funcionando!"}


@app.get("/health", tags=["Status"])
def health_check():
    return {"status": "ok"}
