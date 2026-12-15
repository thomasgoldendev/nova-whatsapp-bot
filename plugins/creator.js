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
            number: `+${config.OWNER_NUMBER}`,
            photo: config.MENU_IMAGE_URL,
            bio: "Developer of NOVA-MD"
        };

        const caption = `
*╭━〔 🌐 𝐍ᴏᴠᴀ 𝐌ᴅ 〕━⬣*
*│♲︎︎︎ 👑 ᴄʀᴇᴀᴛᴏʀ:* ${ownerInfo.name}
*│♲︎︎︎ 📞 ɴᴜᴍʙᴇʀ:* ${ownerInfo.number}
*│♲︎︎︎ 📝 ʙɪᴏ:* ${ownerInfo.bio}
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
                    newsletterJid: '120363422510118376@newsletter',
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
