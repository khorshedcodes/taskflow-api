const z = require("zod");

const registerValidate = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(8),
});

module.exports = { registerValidate };
