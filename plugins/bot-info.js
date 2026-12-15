const { cmd } = require("../command");
const config = require("../config");
const os = require("os");

cmd({
    pattern: "nova",
    alias: ["novainfo", "botinfo"],
    desc: "NOVA-MD full introduction",
    category: "info",
    react: "✨",
    filename: __filename
}, async (conn, mek, m, { from }) => {
    try {
        const uptime = process.uptime();
        const h = Math.floor(uptime / 3600);
        const min = Math.floor((uptime % 3600) / 60);
        const sec = Math.floor(uptime % 60);

        const text = `
╭━〔 🌐 𝐍ᴏᴠᴀ 𝐌ᴅ 𝐈ɴғᴏ 〕━⬣
│♲︎︎︎ 🤖 *Bot Name:* ${config.BOT_NAME}
│♲︎︎︎ 👑 *Owner:* ${config.OWNER_NAME}${config.OWNER_NUMBER ? `\n│♲︎︎︎ 📞 *Owner No:* +${config.OWNER_NUMBER}` : ""}
│♲︎︎︎ 🔣 *Prefix:* ${config.PREFIX}
│♲︎︎︎ ⚙️ *Mode:* ${config.MODE}
│♲︎︎︎ 🔌 *Engine:* Baileys Multi-Device
│
│♲︎︎︎ ⏳ *Uptime:* ${h}h ${min}m ${sec}s
│♲︎︎︎ 💻 *Platform:* ${os.platform()}
╰━━━━━━━━━━━━━━━━━━━━━━⬣

> 𝐏ᴏᴡᴇʀᴇᴅ 𝐁ʏ 𝐍ᴏᴠᴀ 𝐌ᴅ
`;

        await conn.sendMessage(from, {
            text,
            contextInfo: {
                mentionedJid: [m.sender]
            }
        }, { quoted: mek });
    } catch (e) {
        console.log(e);
    }
});
