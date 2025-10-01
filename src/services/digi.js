export async function notif(body) {
    const base = `https://api.telegram.org/bot${body.BotId}/sendMessage`
    const params = new URLSearchParams({
      chat_id: body.ChatId,
      text: body.Message
    })
  
    if (body.ParseMode !== undefined) {
      params.append('parse_mode', body.ParseMode)
    }
  
    const url = `${base}?${params.toString()}`
  
    try {
      await fetch(url)
    } catch (error) {
      // خطا رو به صورت امن مدیریت می‌کنیم
      console.error('Telegram Error:', error)
      throw new Error('ارسال پیام به تلگرام با مشکل مواجه شد')
    }
  }
  