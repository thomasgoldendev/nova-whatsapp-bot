const { cmd } = require('../command');
const config = require('../config');

cmd({
    pattern: "creator",
    alias: ["coder", "dev", "owner"],
    desc: "Show bot creator information",
    category: "info",
    react: "👑",
    filename: __filename
}, async (conn, mek, m, { from, sender, reply }) => {
    try {

        const ownerInfo = {
            name: config.OWNER_NAME || "𝐍ᴏᴠᴀ 𝐌ᴅ",
            number: config.OWNER_NUMBER ? `+${config.OWNER_NUMBER}` : "Not configured",
            photo: config.MENU_IMAGE_URL
        };

        const caption = `
*╭━〔 🌐 𝐍ᴏᴠᴀ 𝐌ᴅ 〕━⬣*
*│♲︎︎︎ 👑 ᴏᴡɴᴇʀ:* ${ownerInfo.name}
*│♲︎︎︎ 📞 ɴᴜᴍʙᴇʀ:* ${ownerInfo.number}
*│*
*│♲︎︎︎ 🤖 ʙᴏᴛ:* ${config.BOT_NAME}
*│♲︎︎︎ ⚡ ᴠᴇʀsɪᴏɴ:* ${config.VERSION || "5.0.0"}
*╰━━━━━━━━━━━━━━━━━━━━⬣*

> 𝐏ᴏᴡᴇʀᴇᴅ 𝐁ʏ 𝐍ᴏᴠᴀ 𝐌ᴅ
`;

        await conn.sendMessage(from, {
            image: { url: ownerInfo.photo },
            caption,
            contextInfo: {
                mentionedJid: [sender],
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: require('../config').NEWSLETTER_JID,
                    newsletterName: '𝐍ᴏᴠᴀ 𝐌ᴅ',
                    serverMessageId: 143
                }
            }
        }, { quoted: mek });

    } catch (err) {
        console.error("CREATOR ERROR:", err);
        reply(
`*╭━〔 🌐 𝐍ᴏᴠᴀ 𝐌ᴅ 〕━⬣*
*│❌ ᴄʀᴇᴀᴛᴏʀ ᴄᴏᴍᴍᴀɴᴅ ᴇʀʀᴏʀ*
*│⏳ Please try again later*
*╰━━━━━━━━━━━━━━━━━━━━⬣*

> 𝐏ᴏᴡᴇʀᴇᴅ 𝐁ʏ 𝐍ᴏᴠᴀ 𝐌ᴅ`
        ); 
    }
});
