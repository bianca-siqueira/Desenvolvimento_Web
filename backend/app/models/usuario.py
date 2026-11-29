from datetime import datetime, timezone
from sqlmodel import Field, SQLModel


class Usuario(SQLModel, table=True):
    __tablename__ = "usuarios"

    id: int | None = Field(default=None, primary_key=True)
    nome: str = Field(max_length=120)
    email: str = Field(max_length=255, unique=True, index=True)
    senha_hash: str = Field(max_length=255)
    perfil: str = Field(max_length=20, index=True)
    turma: str | None = Field(default=None, max_length=100)
    criado_em: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
