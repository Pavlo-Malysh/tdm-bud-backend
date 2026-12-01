function describeSource(lead) {
    if (lead.gclid || lead.gbraid || lead.wbraid) return 'Google Ads';
    if (lead.utm_source) {
        return [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ');
    }
    return null;
}

export async function notifyTelegram(env, lead) {
    const { TG_TOKEN, TG_CHAT_ID } = env;
    if (!TG_TOKEN || !TG_CHAT_ID) return;

    const source = describeSource(lead);
    const text =
        `🏠 Нова заявка TDM BUD\n\n` +
        `👤 Імʼя: ${lead.username}\n` +
        `📞 Телефон: ${lead.phone}\n` +
        (source ? `📣 Джерело: ${source}\n` : '');

    try {
        const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
        });
        if (!res.ok) console.error('Telegram error:', await res.text());
    } catch (err) {
        console.error('Telegram request failed:', err.message);
    }
}
