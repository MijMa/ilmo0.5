
const TIMEOUT_MS = 800; // adjust to your timeout window

//Timeout function for async calls
  //Note that we can use env variables here as well if needed UNUSED DELETE TODO?
const withTimeout = <T>(promise: Promise<T>, timeout: number = TIMEOUT_MS) => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("Request timed out")), timeout)
    ),
  ]);
};

export { withTimeout };