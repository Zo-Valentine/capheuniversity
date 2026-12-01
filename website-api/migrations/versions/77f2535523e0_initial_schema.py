"""initial_schema

Revision ID: 77f2535523e0
Revises:
Create Date: 2026-11-24

Creates:
  - university_leads
  - learner_progress  (unique: learner_id + unit_id)
  - role_access_log
"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = '77f2535523e0'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "university_leads",
        sa.Column("id", sa.String(64), primary_key=True, nullable=False),
        sa.Column("lead_type", sa.String(40), nullable=False),
        sa.Column("name", sa.String(200), nullable=False),
        sa.Column("email", sa.String(200), nullable=False),
        sa.Column("organization", sa.String(200), nullable=True),
        sa.Column("role", sa.String(120), nullable=True),
        sa.Column("interest", sa.String(120), nullable=True),
        sa.Column("organization_type", sa.String(120), nullable=True),
        sa.Column("contact_consent", sa.Boolean(), nullable=False, server_default="false"),
        sa.Column("source_page", sa.String(200), nullable=True),
        sa.Column("status", sa.String(40), nullable=False, server_default="new"),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.Column("updated_at", sa.DateTime(), nullable=False),
    )

    op.create_table(
        "learner_progress",
        sa.Column("id", sa.String(64), primary_key=True, nullable=False),
        sa.Column("learner_id", sa.String(64), nullable=False),
        sa.Column("course_id", sa.String(64), nullable=False),
        sa.Column("unit_id", sa.String(64), nullable=False),
        sa.Column("completed_at", sa.DateTime(), nullable=False),
        sa.UniqueConstraint("learner_id", "unit_id", name="uq_learner_unit"),
    )
    op.create_index("ix_learner_progress_learner_id", "learner_progress", ["learner_id"])

    op.create_table(
        "role_access_log",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column("role", sa.String(32), nullable=False),
        sa.Column("moodle_user_id", sa.Integer(), nullable=True),
        sa.Column("ip_address", sa.String(64), nullable=True),
        sa.Column("accessed_at", sa.DateTime(), nullable=False),
    )
    op.create_index("ix_role_access_log_role", "role_access_log", ["role"])
    op.create_index("ix_role_access_log_accessed_at", "role_access_log", ["accessed_at"])


def downgrade() -> None:
    op.drop_index("ix_role_access_log_accessed_at", table_name="role_access_log")
    op.drop_index("ix_role_access_log_role", table_name="role_access_log")
    op.drop_table("role_access_log")

    op.drop_index("ix_learner_progress_learner_id", table_name="learner_progress")
    op.drop_table("learner_progress")

    op.drop_table("university_leads")
