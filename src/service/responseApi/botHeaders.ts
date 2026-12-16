export function botHeaders() {
  const token = process.env.BOT_SERVICE_TOKEN;
  if (!token) throw new Error("BOT_SERVICE_TOKEN não configurado.");
  return { Authorization: `Bearer ${token}` };
}
