// Only a role in the local example. The visitor's actual account is never used.
export const demoRoleKey = 'geoeasy_class_demo_role_v1';
export function inStudentDemo() {
  try {
    const role = sessionStorage.getItem(demoRoleKey);
    return !!role && !role.endsWith('=guest') && !role.endsWith('=');
  } catch {
    return false;
  }
}
