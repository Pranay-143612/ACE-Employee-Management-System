import Department from '../models/Department.js';

const addDepartment = async (req, res) => {
    try {
        const { dep_name, description } = req.body;
        console.log(dep_name, description);
        const newDep = new Department({
            dep_name,
            description
        })
        await newDep.save();
        return res.status(200).json({ success: true, department: newDep })
    } catch (error) {
        return res.status(500).json({ success: false, error: "Add Department Server Error" })
    }
}

const getDepartments = async (req, res) => {
    try {
        const departments = await Department.find()
        return res.status(200).json({ success: true, departments })
    } catch (error) {
        return res.status(500).json({ success: false, error: "Failed to load data of departments" })
    }
}

const getDeptDetails = async (req, res) => {
    try {
        const department = await Department.findById(req.params.id);
        if (!department) {
            return res.status(500).json({ success: false, message: "Not Id error" });
        }
        res.status(200).json({
            success: true,
            department
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
}

const updateDeptDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const { dep_name, description } = req.body;
        const department = await Department.findByIdAndUpdate(
            id,
            {
                dep_name,
                description
            }, {
            new: true,
            runValidators: true
        }
        )
        if (!department) {
            return res.status(500).json({ success: false, message: "Not Id error" });
        }
        res.status(200).json({ success: true, department })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error updating department",
            error: err.message
        });
    }
}

export { addDepartment, getDepartments, getDeptDetails, updateDeptDetails };