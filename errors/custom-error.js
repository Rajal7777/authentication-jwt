class CustomAPIError extends Error {
  //constuctor runs when ever we create a new obj
  constructor(message) {
//pass the message to the parent class Error
    super(message);
  }
}

module.exports = CustomAPIError