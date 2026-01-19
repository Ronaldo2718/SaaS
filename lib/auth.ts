// lib/auth.ts
import { supabase } from './supabase';
import { AppRole } from './database.types';

/**
 * Interface do perfil do usuário
 */
export interface UserProfile {
  id: string;
  role: AppRole;
  parceiro_id: string | null;
  empresa_id: string | null;
  nome_completo: string | null;
  avatar_url: string | null;
  telefone: string | null;
  email: string;
  ativo: boolean;
}

/**
 * Busca o perfil completo do usuário autenticado
 */
export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    console.log('🔍 Buscando sessão...');
    
    // Verificar se há sessão ativa
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    console.log('📋 Sessão:', session ? 'Encontrada' : 'Não encontrada');

    if (sessionError || !session) {
      console.error('❌ Erro na sessão:', sessionError);
      return null;
    }

    console.log('👤 User ID:', session.user.id);
    console.log('📧 Email:', session.user.email);

    // Buscar perfil do usuário
    console.log('🔍 Buscando perfil...');
    const { data: perfil, error: perfilError } = await supabase
      .from('perfis')
      .select('*')
      .eq('id', session.user.id)
      .single();

    console.log('📊 Perfil encontrado:', perfil);
    console.log('❌ Erro do perfil:', perfilError);

    if (perfilError || !perfil) {
      console.error('❌ Erro ao buscar perfil:', perfilError);
      return null;
    }

    console.log('✅ Perfil carregado com sucesso!');
    console.log('🎭 Role:', perfil.role);

    return {
      id: perfil.id,
      role: perfil.role,
      parceiro_id: perfil.parceiro_id,
      empresa_id: perfil.empresa_id,
      nome_completo: perfil.nome_completo,
      avatar_url: perfil.avatar_url,
      telefone: perfil.telefone,
      email: session.user.email || '',
      ativo: perfil.ativo,
    };
  } catch (error) {
    console.error('💥 Erro ao obter perfil do usuário:', error);
    return null;
  }
}

/**
 * Faz login do usuário
 */
export async function signIn(email: string, password: string) {
  try {
    console.log('🔐 Tentando fazer login...');
    console.log('📧 Email:', email);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log('📊 Resposta do login:', data);
    console.log('❌ Erro do login:', error);

    if (error) {
      console.error('❌ Erro no signIn:', error.message);
      return { success: false, error: error.message };
    }

    console.log('✅ Login realizado com sucesso!');
    return { success: true, data };
  } catch (error) {
    console.error('💥 Erro no signIn:', error);
    return {
      success: false,
      error: 'Erro ao fazer login. Tente novamente.',
    };
  }
}

/**
 * Faz logout do usuário
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: 'Erro ao fazer logout. Tente novamente.',
    };
  }
}

/**
 * Registra um novo usuário
 */
export async function signUp(
  email: string,
  password: string,
  nomeCompleto: string
) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nome_completo: nomeCompleto,
        },
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: 'Erro ao criar conta. Tente novamente.',
    };
  }
}

/**
 * Atualiza o último acesso do usuário
 */
export async function updateLastAccess(userId: string) {
  try {
    await supabase
      .from('perfis')
      .update({ ultimo_acesso: new Date().toISOString() })
      .eq('id', userId);
  } catch (error) {
    console.error('Erro ao atualizar último acesso:', error);
  }
}

/**
 * Verifica se o usuário tem permissão para acessar determinado recurso
 */
export function hasPermission(
  userRole: AppRole,
  requiredRoles: AppRole[]
): boolean {
  return requiredRoles.includes(userRole);
}

/**
 * Redireciona usuário baseado no role
 */
export function getRoleRedirectPath(role: AppRole): string {
  const redirectMap: Record<AppRole, string> = {
    admin_global: '/admin',
    parceiro: '/parceiro',
    cliente_admin: '/dashboard',
    cliente_user: '/dashboard',
  };

  return redirectMap[role] || '/dashboard';
}

/**
 * Obter label amigável do role
 */
export function getRoleLabel(role: AppRole): string {
  const labels: Record<AppRole, string> = {
    admin_global: 'Administrador Global',
    parceiro: 'Parceiro',
    cliente_admin: 'Administrador',
    cliente_user: 'Usuário',
  };

  return labels[role] || role;
}
