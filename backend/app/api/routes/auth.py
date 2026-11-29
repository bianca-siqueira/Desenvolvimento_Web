import hmac

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from sqlalchemy.exc import IntegrityError

from app.api.deps import get_usuario_atual
from app.core.config import CODIGO_CONVITE_PROFESSOR
from app.core.security import criar_token, hash_senha, verificar_senha
from app.db.session import get_session
from app.models.usuario import Usuario
from app.schemas.auth import AuthResponse, CadastroRequest, LoginRequest, UsuarioPublico

router = APIRouter(prefix="/api/auth", tags=["Autenticação"])


def montar_resposta(usuario: Usuario) -> AuthResponse:
    return AuthResponse(
        access_token=criar_token(usuario.id, usuario.perfil),
        usuario=UsuarioPublico(
            id=usuario.id,
            nome=usuario.nome,
            email=usuario.email,
            perfil=usuario.perfil,
            turma=usuario.turma,
        ),
    )


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def cadastrar(dados: CadastroRequest, session: Session = Depends(get_session)):
    email = str(dados.email).lower().strip()
    usuario_existente = session.exec(
        select(Usuario).where(Usuario.email == email)
    ).first()

    if usuario_existente:
        raise HTTPException(status_code=409, detail="Este e-mail já está cadastrado.")

    if dados.perfil == "professor":
        codigo_enviado = dados.codigo_convite.strip() if dados.codigo_convite else ""
        codigo_valido = (
            CODIGO_CONVITE_PROFESSOR
            and codigo_enviado
            and hmac.compare_digest(codigo_enviado, CODIGO_CONVITE_PROFESSOR)
        )
        if not codigo_valido:
            raise HTTPException(
                status_code=403,
                detail="Cadastro de professor exige um código de convite válido.",
            )

    usuario = Usuario(
        nome=dados.nome.strip(),
        email=email,
        senha_hash=hash_senha(dados.senha),
        perfil=dados.perfil,
        turma=dados.turma.strip() if dados.turma else None,
    )

    session.add(usuario)
    try:
        session.commit()
    except IntegrityError:
        session.rollback()
        raise HTTPException(status_code=409, detail="Este e-mail já está cadastrado.")
    session.refresh(usuario)
    return montar_resposta(usuario)


@router.post("/login", response_model=AuthResponse)
def login(dados: LoginRequest, session: Session = Depends(get_session)):
    email = str(dados.email).lower().strip()
    usuario = session.exec(
        select(Usuario).where(Usuario.email == email)
    ).first()

    if (
        not usuario
        or usuario.perfil != dados.perfil
        or not verificar_senha(dados.senha, usuario.senha_hash)
    ):
        raise HTTPException(
            status_code=401,
            detail="E-mail, senha ou perfil inválidos.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return montar_resposta(usuario)


@router.get("/me", response_model=UsuarioPublico)
def usuario_atual(usuario: Usuario = Depends(get_usuario_atual)):
    return UsuarioPublico(
        id=usuario.id,
        nome=usuario.nome,
        email=usuario.email,
        perfil=usuario.perfil,
        turma=usuario.turma,
    )
