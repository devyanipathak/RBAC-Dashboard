const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/student.controller");

// ADMIN
router.get("/", auth, role("admin"), controller.getAllStudents);
router.post("/", auth, role("admin"), controller.addStudent);
router.put("/:id", auth, role("admin"), controller.updateStudent);
router.delete("/:id", auth, role("admin"), controller.deleteStudent);

// STUDENT
router.get("/me", auth, role("student"), controller.getMyProfile);
router.put("/me", auth, role("student"), controller.updateMyProfile);

module.exports = router;
