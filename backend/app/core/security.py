from datetime import datetime, timedelta, timezone

import jwt
from fastapi import HTTPException, status
from pwdlib import PasswordHash

from app.core.config import JWT_ALGORITHM, JWT_HORAS_EXPIRACAO, JWT_SECRETO

password_hash = PasswordHash.recommended()


def hash_senha(senha: str) -> str:
    return password_hash.hash(senha)


def verificar_senha(senha: str, senha_hash: str) -> bool:
    return password_hash.verify(senha, senha_hash)


def criar_token(usuario_id: int, perfil: str) -> str:
    if not JWT_SECRETO:
        raise RuntimeError("JWT_SECRETO não foi configurado no ambiente.")

    payload = {
        "sub": str(usuario_id),
        "perfil": perfil,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_HORAS_EXPIRACAO),
    }
    return jwt.encode(payload, JWT_SECRETO, algorithm=JWT_ALGORITHM)


def decodificar_token(token: str) -> dict:
    if not JWT_SECRETO:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Autenticação não configurada no servidor.",
        )

    try:
        return jwt.decode(token, JWT_SECRETO, algorithms=[JWT_ALGORITHM])
    except jwt.PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido ou expirado.",
            headers={"WWW-Authenticate": "Bearer"},
        )
