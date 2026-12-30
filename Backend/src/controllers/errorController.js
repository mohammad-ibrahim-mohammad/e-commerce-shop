function globalErrorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong!";
  let isOperational = err.isOperational || false;
  console.error(err);

  switch (err.code) {
    case "42P01": // table not exist
      statusCode = 500;
      message = "Database table does not exist.";

      break;
    case "23505":
      statusCode = 409;
      message = "A resource with this value already exists.";
      isOperational = true;
      break;
    case "42703":
      statusCode = 500;
      message = "Database column does not exist.";

      break;
    case "23503":
      statusCode = 400;
      message = "Referenced resource does not exist.";
      isOperational = true;
      break;
    case "23502":
      statusCode = 400;
      message = "Required field is missing.";
      isOperational = true;
      break;
    case "23514":
      statusCode = 400;
      message = "Invalid data.";
      isOperational = true;
      break;
    case "22P02":
      statusCode = 400;
      message = "Invalid input.";
      isOperational = true;
      break;
  }

  if (process.env.NODE_ENV === "development") {
    return res.status(statusCode).json({
      status: `${statusCode}`.startsWith("4") ? "fail" : "error",
      stack: err.stack,
      message: message,
    });
  }

  if (isOperational)
    return res.status(statusCode).json({
      status: `${statusCode}`.startsWith("4") ? "fail" : "error",
      message,
    });

  return res.status(500).json({
    status: "error",
    message: "Something went wrong!",
  });
}

export default globalErrorHandler;
