const CustomAPIError = require("./custom-error");
const { StatusCodes } = require("http-status-codes");//provide the corresponding error codes

class UnauthenticatedError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.StatusCodes = StatusCodes.UNAUTHORIZED;
  }
}
