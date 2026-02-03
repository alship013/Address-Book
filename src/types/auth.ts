export interface Role {
  id: string
  name: string
  display_name: string
  description?: string
  max_contacts: number | null
  can_manage_users: boolean
  can_view_analytics: boolean
  can_export_data: boolean
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  user_id: string
  role_id: string
  first_name?: string
  last_name?: string
  company?: string
  phone?: string
  is_active: boolean
  created_at: string
  updated_at: string
  role?: Role
}

export interface UserSession {
  id: string
  user_id: string
  login_time: string
  logout_time?: string
  ip_address?: string
  user_agent?: string
}

export interface ContactLimit {
  id: string
  user_id: string
  current_count: number
  max_allowed: number | null
  last_updated: string
}

export interface AuditLog {
  id: string
  user_id?: string
  action: 'create' | 'update' | 'delete' | 'login' | 'logout'
  table_name?: string
  record_id?: string
  old_data?: any
  new_data?: any
  ip_address?: string
  user_agent?: string
  created_at: string
}

export interface SystemSetting {
  id: string
  key: string
  value: string
  description?: string
  is_public: boolean
  updated_by?: string
  updated_at: string
}

export interface UserStatistics {
  total_contacts: number
  active_contacts: number
  contact_limit: number | null
  role_name: string
  last_login?: string
  total_logins: number
}

export interface SystemStatistics {
  total_users: number
  active_users: number
  total_contacts: number
  users_by_role: Array<{ role: string; count: number }>
  contacts_per_user_avg: number
  new_users_this_month: number
  new_contacts_this_month: number
}

export type RoleName = 'free' | 'premium' | 'business' | 'admin' | 'super_admin'