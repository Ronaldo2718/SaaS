// lib/database.types.ts
/**
 * Tipos gerados automaticamente do schema do Supabase
 * Para regenerar: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > lib/database.types.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AppRole = 'admin_global' | 'parceiro' | 'cliente_admin' | 'cliente_user';

export interface Database {
  public: {
    Tables: {
      planos: {
        Row: {
          id: string;
          nome: string;
          descricao: string | null;
          preco_mensal: number;
          limite_conversas: number | null;
          limite_mensagens_mes: number | null;
          recursos: Json;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          descricao?: string | null;
          preco_mensal: number;
          limite_conversas?: number | null;
          limite_mensagens_mes?: number | null;
          recursos?: Json;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          descricao?: string | null;
          preco_mensal?: number;
          limite_conversas?: number | null;
          limite_mensagens_mes?: number | null;
          recursos?: Json;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      parceiros: {
        Row: {
          id: string;
          nome: string;
          email: string;
          telefone: string | null;
          documento: string | null;
          comissao_percentual: number;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          email: string;
          telefone?: string | null;
          documento?: string | null;
          comissao_percentual?: number;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          email?: string;
          telefone?: string | null;
          documento?: string | null;
          comissao_percentual?: number;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      empresas: {
        Row: {
          id: string;
          parceiro_id: string | null;
          plano_id: string | null;
          nome: string;
          email: string;
          telefone: string | null;
          documento: string | null;
          whatsapp_numero: string | null;
          whatsapp_token: string | null;
          whatsapp_webhook_url: string | null;
          configuracoes_ia: Json;
          limite_conversas_atual: number;
          limite_mensagens_atual: number;
          data_inicio_ciclo: string;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          parceiro_id?: string | null;
          plano_id?: string | null;
          nome: string;
          email: string;
          telefone?: string | null;
          documento?: string | null;
          whatsapp_numero?: string | null;
          whatsapp_token?: string | null;
          whatsapp_webhook_url?: string | null;
          configuracoes_ia?: Json;
          limite_conversas_atual?: number;
          limite_mensagens_atual?: number;
          data_inicio_ciclo?: string;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          parceiro_id?: string | null;
          plano_id?: string | null;
          nome?: string;
          email?: string;
          telefone?: string | null;
          documento?: string | null;
          whatsapp_numero?: string | null;
          whatsapp_token?: string | null;
          whatsapp_webhook_url?: string | null;
          configuracoes_ia?: Json;
          limite_conversas_atual?: number;
          limite_mensagens_atual?: number;
          data_inicio_ciclo?: string;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      perfis: {
        Row: {
          id: string;
          role: AppRole;
          parceiro_id: string | null;
          empresa_id: string | null;
          nome_completo: string | null;
          avatar_url: string | null;
          telefone: string | null;
          preferencias: Json;
          ultimo_acesso: string | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          role?: AppRole;
          parceiro_id?: string | null;
          empresa_id?: string | null;
          nome_completo?: string | null;
          avatar_url?: string | null;
          telefone?: string | null;
          preferencias?: Json;
          ultimo_acesso?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          role?: AppRole;
          parceiro_id?: string | null;
          empresa_id?: string | null;
          nome_completo?: string | null;
          avatar_url?: string | null;
          telefone?: string | null;
          preferencias?: Json;
          ultimo_acesso?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      conversas: {
        Row: {
          id: string;
          empresa_id: string;
          contato_nome: string | null;
          contato_numero: string;
          contato_avatar_url: string | null;
          status: string;
          ultima_mensagem: string | null;
          ultima_mensagem_at: string | null;
          atendente_id: string | null;
          metadata: Json;
          tags: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          empresa_id: string;
          contato_nome?: string | null;
          contato_numero: string;
          contato_avatar_url?: string | null;
          status?: string;
          ultima_mensagem?: string | null;
          ultima_mensagem_at?: string | null;
          atendente_id?: string | null;
          metadata?: Json;
          tags?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          empresa_id?: string;
          contato_nome?: string | null;
          contato_numero?: string;
          contato_avatar_url?: string | null;
          status?: string;
          ultima_mensagem?: string | null;
          ultima_mensagem_at?: string | null;
          atendente_id?: string | null;
          metadata?: Json;
          tags?: string[];
          created_at?: string;
          updated_at?: string;
        };
      };
      mensagens: {
        Row: {
          id: string;
          conversa_id: string;
          empresa_id: string;
          tipo: string;
          direcao: string;
          conteudo: string | null;
          media_url: string | null;
          media_mime_type: string | null;
          remetente: string | null;
          destinatario: string | null;
          whatsapp_id: string | null;
          status: string;
          ia_gerada: boolean;
          ia_modelo: string | null;
          ia_confianca: number | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversa_id: string;
          empresa_id: string;
          tipo: string;
          direcao: string;
          conteudo?: string | null;
          media_url?: string | null;
          media_mime_type?: string | null;
          remetente?: string | null;
          destinatario?: string | null;
          whatsapp_id?: string | null;
          status?: string;
          ia_gerada?: boolean;
          ia_modelo?: string | null;
          ia_confianca?: number | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversa_id?: string;
          empresa_id?: string;
          tipo?: string;
          direcao?: string;
          conteudo?: string | null;
          media_url?: string | null;
          media_mime_type?: string | null;
          remetente?: string | null;
          destinatario?: string | null;
          whatsapp_id?: string | null;
          status?: string;
          ia_gerada?: boolean;
          ia_modelo?: string | null;
          ia_confianca?: number | null;
          metadata?: Json;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      app_role: AppRole;
    };
  };
}
