const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("greet")
    .setDescription("Reply with Greetings with your Name")
    .addStringOption((option) =>
      option
        .setName("name")
        .setDescription("Enter Your Name")
        .setRequired(true)
    ),
  execute: async (interaction) => {
    const name = interaction.options.getString("name");
    interaction.reply(`Hello ${name}!!`);
  },
};
