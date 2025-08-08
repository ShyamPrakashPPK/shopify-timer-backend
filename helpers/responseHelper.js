exports.successResponse = (res, data, message = 'Success') => {
    res.json({ success: true, data, message });
  };
  
  exports.errorResponse = (res, error, status = 400) => {
    res.status(status).json({ success: false, error: error.message || error });
  };
  