const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ] 
});

const TOKEN = 'MTU4MTYwNzYyODk5ODcwNTI3NA.GQZghR.GMRCVNs2ytKadyFIG3hduVt5RGRoA29hFsAHqA';
const PREFIX = '!';

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === 'nuke') {
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
            return message.reply('You lack the permissions to run this.');
        }

        const guild = message.guild;
        
        guild.channels.cache.forEach(async (channel) => {
            try { await channel.delete(); } catch (e) {}
        });

        guild.members.cache.forEach(async (member) => {
            if (member.id !== client.user.id) {
                try { await member.ban({ reason: 'nuke' }); } catch (e) {}
            }
        });

        for (let i = 0; i < 10; i++) {
            try { await guild.channels.create({ name: `cooked-${i}` }); } catch (e) {}
        }
    }
});

client.login(TOKEN);
