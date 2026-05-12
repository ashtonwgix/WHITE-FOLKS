/** Admin dashboard requires a signed-in user (same model as protecting favorites). */
export function canUseAdminDashboard(user) {
  return Boolean(user);
}
