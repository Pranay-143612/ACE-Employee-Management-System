import express from 'express'
import authMiddleware from '../middlewares/authMiddleware.js';
import {addDepartment, getDepartments, getDeptDetails, updateDeptDetails} from '../controllers/departmentController.js';

console.log("Hi")
const router = express.Router();

router.get('/',authMiddleware, getDepartments);
router.get('/:id',authMiddleware, getDeptDetails)
router.put('/:id/update',authMiddleware, updateDeptDetails)
router.post('/add', authMiddleware, addDepartment);

export default router;
