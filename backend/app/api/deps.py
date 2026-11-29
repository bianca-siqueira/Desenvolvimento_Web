from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlmodel import Session

from app.db.session import get_session
from app.models.usuario import Usuario
from app.core.security import decodificar_token

bearer_scheme = HTTPBearer(auto_error=False)


def get_usuario_atual(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    session: Session = Depends(get_session),
) -> Usuario:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Faça login para acessar este recurso.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = decodificar_token(credentials.credentials)
    usuario_id = payload.get("sub")

    try:
        usuario = session.get(Usuario, int(usuario_id))
    except (TypeError, ValueError):
        usuario = None

    if not usuario:
        raise HTTPException(status_code=401, detail="Usuário não encontrado.")

    return usuario


def exigir_perfil(usuario: Usuario, perfil: str) -> None:
    if usuario.perfil != perfil:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Você não tem permissão para realizar esta ação.",
        )
