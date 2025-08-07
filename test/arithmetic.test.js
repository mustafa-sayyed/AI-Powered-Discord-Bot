const arithmeticCommand = require("../commands/utility/arithmetic.js");

describe("arithmetis command should perform correct operation", () => {

  test("should add two numbers correctly", async () => {
    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(5);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "add",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);
    expect(mockReply).toHaveBeenCalledWith("The result is: 15");
  });


  test("should subtract two numbers correctly", async () => {

    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(5);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "subtract",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);
    expect(mockReply).toHaveBeenCalledWith("The result is: 5");
  });


  test("should multiply two numbers correctly", async () => {

    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(5);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "multiply",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);
    expect(mockReply).toHaveBeenCalledWith("The result is: 50");
  });


  test("should divide two numbers correctly", async () => {

    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(5);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "divide",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);
    expect(mockReply).toHaveBeenCalledWith("The result is: 2");
  });

  test("should return error when divide by zero", async () => {

    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(0);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "divide",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);

    expect(mockReply).toHaveBeenCalledWith("Cannot Divide by Zero")
    
  })



  test("should return invalid operation", async () => {

    const mockReply = jest.fn();
    const mockIntegerOption = jest.fn().mockReturnValueOnce(10).mockReturnValueOnce(0);

    const mockInteraction = {
        options: {
            getInteger: mockIntegerOption,
            getString: () => "modulus",
        },
        reply: mockReply
    }

    await arithmeticCommand.execute(mockInteraction);

    expect(mockReply).toHaveBeenCalledWith("Invalid Operation")
    
  })





});
