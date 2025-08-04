class Service {
  constructor(model) {
    this.model = model;
  }

  async createRegister(data) {
    try {
      const newRegister = new this.model(data);
      await newRegister.save();
      return newRegister;
    } catch (error) {
      // É uma boa prática lançar o erro para que o controller possa lidar com ele
      throw new Error(error.message);
    }
  }

  async getAllRegisters() {
    try {
      return this.model.find();
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async getOneRegisterById(id) {
    try {
      return this.model.findById(id);
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async updateRegister(id, updatedData) {
    try {
      const updatedRegister = await this.model.findByIdAndUpdate(
        id,
        updatedData,
        { new: true, runValidators: true }
      );
      if (!updatedRegister) {
        throw new Error("Registro não encontrado");
      }
      return updatedRegister;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async deleteRegister(id) {
    try {
      const deletedRegister = await this.model.findByIdAndDelete(id);
      if (!deletedRegister) {
        throw new Error("Registro não encontrado");
      }
      return deletedRegister;
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

module.exports = Service;
