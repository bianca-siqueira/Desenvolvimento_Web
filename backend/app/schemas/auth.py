from typing import Literal
from pydantic import BaseModel, EmailStr, Field, field_validator


class CadastroRequest(BaseModel):
    nome: str = Field(min_length=2, max_length=120)
    email: EmailStr
    senha: str = Field(min_length=8, max_length=128)
    perfil: Literal["aluno", "professor"] = "aluno"
    turma: str | None = Field(default=None, max_length=100)
    codigo_convite: str | None = None

    @field_validator("nome")
    @classmethod
    def validar_nome(cls, valor: str) -> str:
        valor = valor.strip()
        if len(valor) < 2:
            raise ValueError("Informe seu nome completo.")
        return valor

    @field_validator("senha")
    @classmethod
    def validar_senha(cls, valor: str) -> str:
        if not valor.strip():
            raise ValueError("A senha não pode conter apenas espaços.")
        return valor


class LoginRequest(BaseModel):
    email: EmailStr
    senha: str = Field(min_length=1, max_length=128)
    perfil: Literal["aluno", "professor"]


class UsuarioPublico(BaseModel):
    id: int
    nome: str
    email: EmailStr
    perfil: Literal["aluno", "professor"]
    turma: str | None = None


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    usuario: UsuarioPublico
