const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages
    ] 
});

const TOKEN = process.env.DISCORD_TOKEN;
const SITE_URL = 'http://movixtv.wuaze.com';

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Bot is alive!'));
app.get('/ping', (req, res) => res.send('pong'));
app.listen(PORT, () => console.log(`✅ HTTP сервер на порту ${PORT}`));

client.on('ready', () => {
    console.log(`✅ Бот ${client.user.tag} запущен!`);
    client.user.setPresence({ activities: [{ name: '!site help', type: 2 }] });
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith('!site')) return;
    
    const cmd = message.content.slice(5).trim();
    
    if (cmd === 'status') {
        message.reply(`🟢 Бот работает!\n🌐 Сайт: ${SITE_URL}`);
    } else if (cmd === 'help') {
        message.reply(`**Команды:**\n!site status - статус\n!site help - помощь\n🌐 ${SITE_URL}`);
    } else {
        message.reply('❓ Неизвестно. !site help');
    }
});

client.login(TOKEN);