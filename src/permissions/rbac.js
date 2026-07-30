export const UserRole = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  FACULTY: 'FACULTY',
  STUDENT: 'STUDENT',
  PARENT: 'PARENT',
})

export const RoleRoute = Object.freeze({
  [UserRole.SUPER_ADMIN]: '/system-admin',
  [UserRole.ADMIN]: '/admin',
  [UserRole.FACULTY]: '/faculty/dashboard',
  [UserRole.STUDENT]: '/student',
  [UserRole.PARENT]: '/parent',
})

export const Permission = Object.freeze({
  MANAGE_ALL_USERS: 'MANAGE_ALL_USERS',
  MANAGE_ROLES: 'MANAGE_ROLES',
  SYSTEM_SETTINGS: 'SYSTEM_SETTINGS',
  MANAGE_FACULTY: 'MANAGE_FACULTY',
  MANAGE_STUDENTS: 'MANAGE_STUDENTS',
  MANAGE_PARENTS: 'MANAGE_PARENTS',
  VIEW_ANALYTICS: 'VIEW_ANALYTICS',
  MANAGE_ACADEMICS: 'MANAGE_ACADEMICS',
  MARK_ATTENDANCE: 'MARK_ATTENDANCE',
  ENTER_MARKS: 'ENTER_MARKS',
  MANAGE_ASSIGNMENTS: 'MANAGE_ASSIGNMENTS',
  MANAGE_MATERIALS: 'MANAGE_MATERIALS',
  VIEW_OWN_TIMETABLE: 'VIEW_OWN_TIMETABLE',
})

export const rolePermissions = Object.freeze({
  [UserRole.SUPER_ADMIN]: Object.values(Permission),
  [UserRole.ADMIN]: [
    Permission.MANAGE_FACULTY, Permission.MANAGE_STUDENTS, Permission.MANAGE_PARENTS,
    Permission.VIEW_ANALYTICS, Permission.MANAGE_ACADEMICS,
  ],
  [UserRole.FACULTY]: [
    Permission.MARK_ATTENDANCE, Permission.ENTER_MARKS, Permission.MANAGE_ASSIGNMENTS,
    Permission.MANAGE_MATERIALS, Permission.VIEW_OWN_TIMETABLE,
  ],
  [UserRole.STUDENT]: [],
  [UserRole.PARENT]: [],
})

export const hasRole = (user, allowedRoles) => Boolean(user && allowedRoles.includes(user.role))
export const hasPermission = (user, permission) => Boolean(user && rolePermissions[user.role]?.includes(permission))
export const homeForRole = role => RoleRoute[role] || '/'
