// Shared sender for the site's existing Telegram-based enquiry system.
const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string | undefined;

export const TELEGRAM_CONFIGURED = Boolean(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID);

/** Sends a plain-text message. Throws if the enquiry was not delivered. */
export async function sendTelegramMessage(text: string): Promise<void> {
  if (!TELEGRAM_CONFIGURED) {
    throw new Error("Enquiry service is not configured");
  }
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
  });
  if (!response.ok) {
    throw new Error(`Enquiry delivery failed (${response.status})`);
  }
}
