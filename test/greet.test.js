const greetCommand = require('../commands/utility/greet.js');

it("should greet with your name", async () => {
    const mockReply = jest.fn();

    const mockInteraction = {
        options: {
            getString: () => "Mustafa"
        },
        reply: mockReply,
    }

    await greetCommand.execute(mockInteraction);
    
    expect(mockReply).toHaveBeenCalledWith("Hello Mustafa!!");

}) 