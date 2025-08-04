class Controller {
  constructor(service) {
    this.service = service;
  }

  async createNew(req, res, next) {
    const dataCreate = req.body;
    try {
      const newRegisterCreated = await this.service.createRegister(dataCreate);
      return res.status(200).json(newRegisterCreated);
    } catch (error) {}
  }

  async getOneById(req, res, next) {
    const { id } = req.params;
    try {
      const register = await this.service.getOneRegisterById(Number(id));

      if (register !== null) {
        return res.status(200).json(register);
      }
    } catch (error) {}
  }

  async getAll(req, res, next) {
    try {
      const registerList = await this.service.getAllRegisters();
      return res.status(200).json(registerList);
    } catch (error) {}
  }

  async update(req, res, next) {
    const { id } = req.params;
    const updatedData = req.body;
    try {
      const isUpdated = await this.service.updateRegister(updatedData, where);
      if (isUpdated !== null) {
        return res.status(200).json({ message: "Updated with success!" });
      }
    } catch (error) {
      return res.status(500).json({ error: "error to update register." });
    }
  }

  async delete(req, res, next) {
    const { id } = req.params;
    try {
      const register = await this.service.deleteRegister(Number(id));
      if (register !== null) {
        res.status(200).json({ message: `id ${id} delete with success!` });
      }
    } catch (error) {}
  }
}

module.exports = Controller;
