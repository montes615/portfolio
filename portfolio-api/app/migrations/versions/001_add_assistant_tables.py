"""add assistant tables

Revision ID: 001
Revises: 
Create Date: 2025-10-23

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Crear tabla knowledge_files
    op.create_table(
        'knowledge_files',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('filename', sa.String(), nullable=False),
        sa.Column('file_path', sa.String(), nullable=False),
        sa.Column('file_hash', sa.String(), nullable=False),
        sa.Column('openai_file_id', sa.String(), nullable=True),
        sa.Column('status', sa.String(), nullable=True, server_default='active'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_knowledge_files_id'), 'knowledge_files', ['id'], unique=False)
    op.create_index(op.f('ix_knowledge_files_filename'), 'knowledge_files', ['filename'], unique=True)
    
    # Crear tabla assistant_config
    op.create_table(
        'assistant_config',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('assistant_id', sa.String(), nullable=False),
        sa.Column('vector_store_id', sa.String(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_assistant_config_assistant_id'), 'assistant_config', ['assistant_id'], unique=True)
    
    # Crear tabla conversation_threads
    op.create_table(
        'conversation_threads',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('session_id', sa.String(), nullable=False),
        sa.Column('thread_id', sa.String(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=True),
        sa.Column('last_message_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_conversation_threads_id'), 'conversation_threads', ['id'], unique=False)
    op.create_index(op.f('ix_conversation_threads_session_id'), 'conversation_threads', ['session_id'], unique=True)
    op.create_index(op.f('ix_conversation_threads_thread_id'), 'conversation_threads', ['thread_id'], unique=True)


def downgrade() -> None:
    # Eliminar tablas en orden inverso
    op.drop_index(op.f('ix_conversation_threads_thread_id'), table_name='conversation_threads')
    op.drop_index(op.f('ix_conversation_threads_session_id'), table_name='conversation_threads')
    op.drop_index(op.f('ix_conversation_threads_id'), table_name='conversation_threads')
    op.drop_table('conversation_threads')
    
    op.drop_index(op.f('ix_assistant_config_assistant_id'), table_name='assistant_config')
    op.drop_table('assistant_config')
    
    op.drop_index(op.f('ix_knowledge_files_filename'), table_name='knowledge_files')
    op.drop_index(op.f('ix_knowledge_files_id'), table_name='knowledge_files')
    op.drop_table('knowledge_files')
