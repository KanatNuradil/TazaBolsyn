const { sequelize } = require('../db/config');

// Utility functions for common operations
const fetchAll = async (model, options = {}) => {
  try {
    return await model.findAll(options);
  } catch (error) {
    console.error('Error fetching records:', error);
    throw error;
  }
};

const fetchById = async (model, id, options = {}) => {
  try {
    return await model.findByPk(id, options);
  } catch (error) {
    console.error(`Error fetching record with id ${id}:`, error);
    throw error;
  }
};

const insertRecord = async (model, data) => {
  try {
    return await model.create(data);
  } catch (error) {
    console.error('Error creating record:', error);
    throw error;
  }
};

const updateRecord = async (model, id, updates) => {
  try {
    const record = await model.findByPk(id);
    if (!record) {
      throw new Error('Record not found');
    }
    return await record.update(updates);
  } catch (error) {
    console.error(`Error updating record with id ${id}:`, error);
    throw error;
  }
};

const deleteRecord = async (model, id) => {
  try {
    const record = await model.findByPk(id);
    if (!record) {
      throw new Error('Record not found');
    }
    await record.destroy();
    return { success: true };
  } catch (error) {
    console.error(`Error deleting record with id ${id}:`, error);
    throw error;
  }
};

module.exports = {
  sequelize,
  fetchAll,
  fetchById,
  insertRecord,
  updateRecord,
  deleteRecord
};
    .from(table)
    .delete()
    .eq('id', id);
    
  if (error) throw error;
  return true;
};
