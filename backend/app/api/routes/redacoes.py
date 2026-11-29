from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

from app.api.deps import exigir_perfil, get_usuario_atual
from app.db.session import get_session
from app.models.redacao import Redacao
from app.models.usuario import Usuario
from app.schemas.redacao import CorrecaoIA, CorrecaoProfessor, RedacaoCriacao, RedacaoResponse
from app.services.ia_service import corrigir_redacao

router = APIRouter(prefix="/api/redacoes", tags=["Redações"])


def serializar_redacao(
    redacao: Redacao,
    aluno: Usuario,
    para_aluno: bool = False,
) -> RedacaoResponse:
    feedback_liberado = redacao.status == "Revisado"
    pode_visualizar_avaliacao = not para_aluno or feedback_liberado

    return RedacaoResponse(
        id=redacao.id,
        aluno=aluno.nome,
        alunoemail=aluno.email,
        turma=aluno.turma or "Não informada",
        tema=redacao.tema,
        texto=redacao.texto,
        status=redacao.status,
        destaques=(redacao.destaques or []) if pode_visualizar_avaliacao else [],
        avaliacaoIA=redacao.avaliacao_ia if pode_visualizar_avaliacao else None,
        correcao=redacao.correcao if pode_visualizar_avaliacao else None,
        criada_em=redacao.criada_em.isoformat(),
    )


def obter_redacao_ou_404(redacao_id: int, session: Session) -> Redacao:
    redacao = session.get(Redacao, redacao_id)
    if not redacao:
        raise HTTPException(status_code=404, detail="Redação não encontrada.")
    return redacao


@router.post("", response_model=RedacaoResponse, status_code=status.HTTP_201_CREATED)
def enviar_redacao(
    dados: RedacaoCriacao,
    session: Session = Depends(get_session),
    usuario: Usuario = Depends(get_usuario_atual),
):
    exigir_perfil(usuario, "aluno")

    redacao = Redacao(
        aluno_id=usuario.id,
        tema=dados.tema.strip(),
        texto=dados.texto.strip(),
        status="Pendente",
    )
    session.add(redacao)
    session.commit()
    session.refresh(redacao)
    return serializar_redacao(redacao, usuario, para_aluno=True)


@router.get("/minhas", response_model=list[RedacaoResponse])
def listar_minhas_redacoes(
    session: Session = Depends(get_session),
    usuario: Usuario = Depends(get_usuario_atual),
):
    exigir_perfil(usuario, "aluno")
    redacoes = session.exec(
        select(Redacao)
        .where(Redacao.aluno_id == usuario.id)
        .order_by(Redacao.criada_em.desc())
    ).all()
    return [serializar_redacao(redacao, usuario, para_aluno=True) for redacao in redacoes]


@router.get("", response_model=list[RedacaoResponse])
def listar_redacoes_professor(
    session: Session = Depends(get_session),
    usuario: Usuario = Depends(get_usuario_atual),
):
    exigir_perfil(usuario, "professor")
    redacoes = session.exec(
        select(Redacao).order_by(Redacao.criada_em.desc())
    ).all()

    resultado = []
    for redacao in redacoes:
        aluno = session.get(Usuario, redacao.aluno_id)
        if aluno:
            resultado.append(serializar_redacao(redacao, aluno))
    return resultado


@router.post("/{redacao_id}/analisar", response_model=RedacaoResponse)
def analisar_redacao(
    redacao_id: int,
    session: Session = Depends(get_session),
    usuario: Usuario = Depends(get_usuario_atual),
):
    exigir_perfil(usuario, "professor")
    redacao = obter_redacao_ou_404(redacao_id, session)
    aluno = session.get(Usuario, redacao.aluno_id)

    if not aluno:
        raise HTTPException(status_code=404, detail="Aluno vinculado à redação não encontrado.")

    try:
        avaliacao = corrigir_redacao(texto=redacao.texto, tema=redacao.tema)
    except ValueError as erro:
        raise HTTPException(status_code=503, detail=str(erro))
    except Exception as erro:
        print(f"Erro ao chamar Gemini: {type(erro).__name__}: {erro}")
        raise HTTPException(
            status_code=502,
            detail="Não foi possível realizar a análise da redação. Tente novamente.",
        )

    avaliacao_validada = CorrecaoIA.model_validate(avaliacao)
    dados_ia = avaliacao_validada.model_dump()
    redacao.avaliacao_ia = dados_ia
    redacao.destaques = [destaque.model_dump() for destaque in avaliacao_validada.destaques]
    redacao.status = "Em Análise"

    session.add(redacao)
    session.commit()
    session.refresh(redacao)
    return serializar_redacao(redacao, aluno)


@router.patch("/{redacao_id}/correcao", response_model=RedacaoResponse)
def salvar_correcao_professor(
    redacao_id: int,
    dados: CorrecaoProfessor,
    session: Session = Depends(get_session),
    usuario: Usuario = Depends(get_usuario_atual),
):
    exigir_perfil(usuario, "professor")
    redacao = obter_redacao_ou_404(redacao_id, session)
    aluno = session.get(Usuario, redacao.aluno_id)

    if not aluno:
        raise HTTPException(status_code=404, detail="Aluno vinculado à redação não encontrado.")

    redacao.correcao = {
        "notas": dados.notas.model_dump(),
        "justificativa": dados.justificativa.strip(),
        "comentario": dados.comentario.strip(),
    }
    redacao.status = dados.status

    session.add(redacao)
    session.commit()
    session.refresh(redacao)
    return serializar_redacao(redacao, aluno)
