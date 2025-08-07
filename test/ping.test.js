const pingCommand = require('../commands/utility/ping.js');

test("ping command should reply with Pong!", async () => {
    const mockReply = jest.fn();

    const mockInteraction = {
        reply: mockReply,
        commandName: "ping",
    }

    await pingCommand.execute(mockInteraction);


    expect(mockReply).toHaveBeenCalledWith("Pong!");
    expect(mockReply).toHaveBeenCalledTimes(1);

})