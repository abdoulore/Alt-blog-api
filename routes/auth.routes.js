const router = require("express").Router();
const { signup, signin } = require("../controllers/auth.controller");
const { validate } = require("../middleware/validate");
const { signupSchema, signinSchema } = require("../validators/auth.validator");

router.post("/signup", validate(signupSchema), signup);
router.post("/signin", validate(signinSchema), signin);

module.exports = router;

