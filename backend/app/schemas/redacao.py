from typing import Any, Literal
from pydantic import BaseModel, Field, field_validator


class RedacaoCriacao(BaseModel):
    tema: str = Field(min_length=3, max_length=255)
    texto: str = Field(min_length=50, max_length=15000)

    @field_validator("tema")
    @classmethod
    def validar_tema(cls, valor: str) -> str:
        valor = valor.strip()
        if len(valor) < 3:
            raise ValueError("Informe um tema válido.")
        return valor

    @field_validator("texto")
    @classmethod
    def validar_texto(cls, valor: str) -> str:
        valor = valor.strip()
        if len(valor) < 50:
            raise ValueError("A redação precisa ter pelo menos 50 caracteres.")
        return valor


class Notas(BaseModel):
    c1: int = Field(ge=0, le=200)
    c2: int = Field(ge=0, le=200)
    c3: int = Field(ge=0, le=200)
    c4: int = Field(ge=0, le=200)
    c5: int = Field(ge=0, le=200)

    @field_validator("c1", "c2", "c3", "c4", "c5")
    @classmethod
    def validar_notas(cls, valor: int) -> int:
        if valor not in (0, 40, 80, 120, 160, 200):
            raise ValueError("A nota deve ser 0, 40, 80, 120, 160 ou 200.")
        return valor


class Destaque(BaseModel):
    tipo: Literal["tese", "argumento", "repertorio"]
    trecho: str


class CorrecaoIA(BaseModel):
    notas: Notas
    justificativa: str
    destaques: list[Destaque]


class CorrecaoProfessor(BaseModel):
    notas: Notas
    justificativa: str = Field(min_length=1, max_length=10000)
    comentario: str = Field(default="", max_length=5000)
    status: Literal["Em Análise", "Revisado"]


class RedacaoResponse(BaseModel):
    id: int
    aluno: str
    alunoemail: str
    turma: str
    tema: str
    texto: str
    status: str
    destaques: list[dict[str, Any]]
    avaliacaoIA: dict[str, Any] | None
    correcao: dict[str, Any] | None
    criada_em: str
