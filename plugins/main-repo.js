const fs = require('fs');
const path = require('path');
const config = require('../config');
const { cmd } = require('../command');

// Safe fetch for all Node versions
const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

cmd({
    pattern: "repo",
    alias: ["sc", "script", "info"],
    desc: "Fetch information about bot GitHub repository",
    react: "🩷",
    category: "info",
    filename: __filename
}, async (conn, mek, m, { from, reply }) => {

    const githubRepoURL = process.env.REPO_URL || 'https://github.com/NOVA-MD/NOVA-MD';

    try {
        const match = githubRepoURL.match(/github\.com\/([^/]+)\/([^/]+)/);
        if (!match) return reply("❌ Invalid GitHub repository URL");

        const username = match[1];
        const repoName = match[2];

        const response = await fetch(`https://api.github.com/repos/${username}/${repoName}`);
        if (!response.ok) throw new Error(`GitHub API Error: ${response.status}`);

        const repoData = await response.json();

        const caption = `
❛ ━━━━･✨❪ 𝐍𝐎𝐕𝐀 𝐌𝐃 𝐆𝐈𝐓 ❫✨･━━━━ ❜

✨ 𝐁𝐨𝐭   : ${repoData.name}
👑 𝐎𝐰𝐧𝐞𝐫 : ${repoData.owner.login}
⭐ 𝐒𝐭𝐚𝐫𝐬  : ${repoData.stargazers_count}
🍴 𝐅𝐨𝐫𝐤𝐬  : ${repoData.forks_count}

🔗 𝐆𝐢𝐭𝐡𝐮𝐛 𝐔𝐫𝐥 :
${repoData.html_url}

> 📌 𝐏ᴏᴡᴇʀᴇᴅ 𝐁ʏ 𝐍ᴏᴠᴀ 𝐌ᴅ
`;

        await conn.sendMessage(from, {
            image: { url: config.MENU_IMAGE_URL },
            caption,
            contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: require('../config').NEWSLETTER_JID,
                    newsletterName: '𝐍ᴏᴠᴀ 𝐌ᴅ',
                    serverMessageId: 143
                }
            }
        }, { quoted: mek });

        // Optional voice
        const audioPath = path.join(__dirname, '../assets/menu.m4a');
        if (fs.existsSync(audioPath)) {
            await conn.sendMessage(from, {
                audio: fs.readFileSync(audioPath),
                mimetype: 'audio/mp4',
                ptt: false
            }, { quoted: mek });
        }

    } catch (err) {
        console.error("REPO ERROR:", err);
        reply(`
╔═══════════╗
║✨ 𝐍𝐎𝐕𝐀 𝐌𝐃 𝐆𝐈𝐓 ✨║
╠═══════════╣
║ ❎ 𝐑𝐞𝐩𝐨 𝐅𝐞𝐭𝐜𝐡 𝐅𝐚𝐢𝐥𝐞𝐝 
║ ⏳ 𝐓𝐫𝐲 𝐀𝐠𝐚𝐢𝐧 𝐋𝐚𝐭𝐞r   
╚═══════════╝

`);
    }
});
