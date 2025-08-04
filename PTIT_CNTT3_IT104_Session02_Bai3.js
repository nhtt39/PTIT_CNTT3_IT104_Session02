const typeConsole = (type) => {
  switch (type) {
    case "log":
      console.log("Đây là type: log");
      break;
    case "warn":
      console.warn("Đây là type: warn");
      break;
    case "error":
      console.error("Đây là type: error");
      break;
    default:
      console.log("Đây là type: log");
  }
};