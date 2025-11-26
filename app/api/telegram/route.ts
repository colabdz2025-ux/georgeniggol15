import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json()

    // Получаем переменные окружения
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN
    const telegramChatId = process.env.TELEGRAM_CHAT_ID

    // Если переменные не установлены, логируем и возвращаем более информативную ошибку
    if (!telegramBotToken || !telegramChatId) {
      console.warn(
        "[v0] Telegram environment variables not configured. Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel project settings.",
      )
      console.log("[v0] Form data received:", { name, email, phone, message })

      // В preview режиме возвращаем успех с информацией для пользователя
      return NextResponse.json(
        {
          success: false,
          message: "Telegram не настроен. Добавьте переменные окружения перед развертыванием на Vercel.",
          isPreview: true,
        },
        { status: 200 },
      )
    }

    // Формируем сообщение для Telegram
    const telegramMessage = `
🔔 <b>Новая заявка с сайта BuildCraft</b>

<b>Имя:</b> ${name}
<b>Email:</b> ${email}
<b>Телефон:</b> ${phone}
<b>Сообщение:</b> ${message}

⏰ Время: ${new Date().toLocaleString("ru-RU")}
    `.trim()

    // Отправляем сообщение в Telegram
    const telegramUrl = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: telegramChatId,
        text: telegramMessage,
        parse_mode: "HTML",
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to send Telegram message")
    }

    return NextResponse.json({ success: true, message: "Message sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error sending message:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
