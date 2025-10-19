const Role = require('../models/Role');

/**
 * @desc    Get all roles
 * @route   GET /api/roles
 * @access  Private/Admin
 */
exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find({});
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

/**
 * @desc    Create a new role
 * @route   POST /api/roles
 * @access  Private/Admin
 */
exports.createRole = async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Role name is required' });
  }

  try {
    const roleExists = await Role.findOne({ name });

    if (roleExists) {
      return res.status(400).json({ message: 'Role already exists' });
    }

    const role = new Role({ name });
    const createdRole = await role.save();
    res.status(201).json(createdRole);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

/**
 * @desc    Update a role
 * @route   PUT /api/roles/:id
 * @access  Private/Admin
 */
exports.updateRole = async (req, res) => {
  const { name } = req.body;

  try {
    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    role.name = name || role.name;

    const updatedRole = await role.save();
    res.json(updatedRole);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

/**
 * @desc    Delete a role
 * @route   DELETE /api/roles/:id
 * @access  Private/Admin
 */
exports.deleteRole = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await role.remove();
    res.json({ message: 'Role removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
