from datetime import datetime, timezone
from typing import Any
from sqlalchemy import Column, JSON, Text
from sqlmodel import Field, SQLModel


class Redacao(SQLModel, table=True):
    __tablename__ = "redacoes"

    id: int | None = Field(default=None, primary_key=True)
    aluno_id: int = Field(foreign_key="usuarios.id", index=True)
    tema: str = Field(max_length=255)
    texto: str = Field(sa_column=Column(Text, nullable=False))
    status: str = Field(default="Pendente", max_length=20, index=True)
    avaliacao_ia: dict[str, Any] | None = Field(
        default=None,
        sa_column=Column(JSON, nullable=True),
    )
    destaques: list[dict[str, str]] | None = Field(
        default=None,
        sa_column=Column(JSON, nullable=True),
    )
    correcao: dict[str, Any] | None = Field(
        default=None,
        sa_column=Column(JSON, nullable=True),
    )
    criada_em: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
