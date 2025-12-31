const Discord = require("discord.js");

module.exports = {
    name: "postar-wl",
    description: "Sistema de Liberção de ID",
    type: Discord.ApplicationCommandType.ChatInput,
    run: async (client, interaction, args) => {

        if (!interaction.member.permissions.has('Administrator')) return interaction.reply({ content: "\`\`🔮\`\` **Você não tem permições suficentes!**" })

        let embed_painel = new Discord.EmbedBuilder()
            .setColor('2f3136')
            .setAuthor({ name: 'Sistema de AutoLiberação', iconURL: client.user.displayAvatarURL({ dynamic: true }), })
            .setDescription(`\`\`\`✅ LIBERAR SEU ID\`\`\`
        **・**Para Liberar seu **ID** clique no **BOTÃO** abaixo
        **・**Caso enfrente algum problema contate um **STAFF**
        **・**Para obter seu **ID** você deve conectar no servidor`)
        .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))

        let iniciar = new Discord.ButtonBuilder().setCustomId("wl_iniciar-forms-modals").setLabel("😈 Liberar ID").setStyle(Discord.ButtonStyle.Secondary);
        const painel_wl = new Discord.ActionRowBuilder().addComponents(iniciar)

        interaction.reply({ embeds: [embed_painel], components: [painel_wl] })
    }
}