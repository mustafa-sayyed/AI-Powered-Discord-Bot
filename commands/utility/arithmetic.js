const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("arithmetic")
    .setDescription("Performs basic arithmetic operation")
    .addIntegerOption((option) =>
      option.setName("a").setDescription("First Number").setRequired(true)
    )
    .addIntegerOption((option) =>
      option.setName("b").setDescription("Second Number").setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName("operation")
        .setDescription("Select which operation to perform")
        .setRequired(true)
        .addChoices(
          { name: "add", value: "add" },
          { name: "subtract", value: "subtract" },
          { name: "multiply", value: "multiply" },
          { name: "divide", value: "divide" }
        )
    ),

    execute: async (interaction) => {
        const num1 = interaction.options.getInteger("a");
        const num2 = interaction.options.getInteger("b");
        const operation = interaction.options.getString("operation");
        let res = 0;

        switch(operation) {
            case "add":
                res = num1 + num2;
                break;
            case "subtract":
                res = num1 - num2;
                break;
            case "multiply":
                res = num1 * num2;
                break;
            case "divide":
                if (num2 === 0) {
                    return interaction.reply("Cannot Divide by Zero");
                }
                res = num1 / num2;
                break;
            default: 
                interaction.reply("Invalid Operation");
        }
        interaction.reply(`The result is: ${res}`);
    }
};
