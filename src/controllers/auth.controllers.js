const { registerValidate } = require("../validators/validation");
const authService = require("../services/auth.service");

const register = async (req, res, next) => {
  try {
    const validData = registerValidate.safeParse(req.body);
    if (validData.error) {
      return res.json({
        message: "error",
        error: validData.error,
      });
    }
    const result = await authService.register(validData.data);
    res.status(201).json({
      message: "success",
      user: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register };
