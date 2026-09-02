class CustomNotFoundError extends Error {
    statusCode: number;
    constructor(message: string) {
      super(message);
      this.statusCode = 404;
      // Cutomize the this.name to appear as NotFoundError: message when stringified
      this.name = "NotFoundError";
    }
  }
  
  export default CustomNotFoundError;
  