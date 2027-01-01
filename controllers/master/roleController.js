const jwt = require("jsonwebtoken");
const roleModel = require("../../models/roles");

async function index(req, res) {
  try {
    const data = await roleModel.viewRoles();
    if (row.length === 0) {
      return res.status(400).json({
        message: "Data tidak ditemukan",
      });
    }

    return res.status(200).json({
      data: data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Gagal mengambil data",
    });
  }
}

async function create(req, res) {
  try {
    const { role_code, name } = req.body;
    const [data] = await roleModel.createRoles({ role_code, name });
    if (!data) {
      return res.status(400).json({
        message: "Kolom Role Code dan Name wajib di isi!!!",
      });
    }
    return res.status(201).json({
      message: "Data berhasil ditambahkan",
      data: data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Data tidak dapat ditambahkan",
    });
  }
}

async function update(req, res) {
  const { role_code, name } = req.body;
  try {
    const [data] = await roleModel.updateRoles(req.params.id, {
      role_code,
      name,
    });
    if (!data) {
      return res.status(400).json({
        message: "Kolom Role Code dan Name wajib diisi!",
      });
    }
    return res.status(201).json({
      message: "Data berhasil di ubah",
      data: data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Data tidak dapat diubah",
    });
  }
}

async function delete_role(req, res) {
  try {
    const [row] = await roleModel.deleteRoles(req.params.id);
    if (row.length === 0) {
      return res.status(400).json({
        message: "Tidak ada data yang sesuai!",
      });
    }
    return res.status(201).json({
      messsage: "Data berhasil di hapus!",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Data tidak dapat di hapus!",
    });
  }
}

module.exports = {
  index,
  create,
  update,
  delete_role,
};
