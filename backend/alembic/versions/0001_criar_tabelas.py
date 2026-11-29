"""Cria as tabelas iniciais de usuários e redações."""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0001_criar_tabelas"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "usuarios",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("nome", sa.String(length=120), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("senha_hash", sa.String(length=255), nullable=False),
        sa.Column("perfil", sa.String(length=20), nullable=False),
        sa.Column("turma", sa.String(length=100), nullable=True),
        sa.Column("criado_em", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_usuarios_email", "usuarios", ["email"], unique=True)
    op.create_index("ix_usuarios_perfil", "usuarios", ["perfil"], unique=False)

    op.create_table(
        "redacoes",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("aluno_id", sa.Integer(), nullable=False),
        sa.Column("tema", sa.String(length=255), nullable=False),
        sa.Column("texto", sa.Text(), nullable=False),
        sa.Column("status", sa.String(length=20), nullable=False),
        sa.Column("avaliacao_ia", sa.JSON(), nullable=True),
        sa.Column("destaques", sa.JSON(), nullable=True),
        sa.Column("correcao", sa.JSON(), nullable=True),
        sa.Column("criada_em", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["aluno_id"], ["usuarios.id"]),
    )
    op.create_index("ix_redacoes_aluno_id", "redacoes", ["aluno_id"], unique=False)
    op.create_index("ix_redacoes_status", "redacoes", ["status"], unique=False)


def downgrade() -> None:
    op.drop_index("ix_redacoes_status", table_name="redacoes")
    op.drop_index("ix_redacoes_aluno_id", table_name="redacoes")
    op.drop_table("redacoes")
    op.drop_index("ix_usuarios_perfil", table_name="usuarios")
    op.drop_index("ix_usuarios_email", table_name="usuarios")
    op.drop_table("usuarios")
