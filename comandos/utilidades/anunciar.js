
const Discord = require('discord.js')

module.exports = {
    name: "anunciar",
    description: "Sistema de anuncio",
    type: Discord.ApplicationCommandType.ChatInput,
    options: [
        {
            name: 'canal',
            description: 'Coloque o nome ou id do canal.',
            type: Discord.ApplicationCommandOptionType.Channel,
            required: true
        },
        {
            name: "titulo",
            description: "Titulo da embed",
            type: Discord.ApplicationCommandOptionType.String,
            required: true
        },
        {
            name: "desc",
            description: "Descrição da embed",
            type: Discord.ApplicationCommandOptionType.String,
            required: true
        },
        {
            name: "image",
            description: "Adicione uma imagem",
            type: Discord.ApplicationCommandOptionType.String,
            required: false
        }
    ],

    run: async (client, interaction) => {
        let channel = interaction.options.getChannel("canal");
        let title = interaction.options.getString("titulo");
        let desc = interaction.options.getString("desc");
        let image = interaction.options.getString("image");

        if (!interaction.member.permissions.has('Administrator')) return interaction.reply({ content: "\`\`😈\`\` **Você não tem permições suficentes!**" })

        const embed = new Discord.EmbedBuilder()
            .setAuthor({ name: 'Anuncio', iconURL: client.user.displayAvatarURL({ dynamic: true }), })
            .setColor('2f3136')
            .setTitle(`\`\`${title}\`\``)
            .setDescription(`${desc} \n`)
            .setImage(image)
            .setThumbnail(client.user.displayAvatarURL({ size: 1024 }))
        channel.send({ embeds: [embed] });

        interaction.reply({ content: `\`\`😈\`\` **Anuncio foi postado com sucesso no canal** ${channel}` })
    }
}