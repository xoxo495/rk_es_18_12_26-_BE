const permissionModel = require("../../models/permission");

async function index(res, req) {
  try {
    const [row] = await permissionModel.viewPermission();
    if (row.length === 0) {
      return res.status(400).json({
        message: "Data tidak ditemukan",
      });
    }

    return res.status(200).json({
      data: row,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Gagal mengambil data!",
    });
  }
}

async function create(res, req) {
  const { view_perm, create_perm, edit_perm, delete_perm, roleId, menuId } =
    req.body;
  if (!roleId || !menuId) {
    return res.status(400).json({
      message: "Field Role dan Menu wajib diisi!!!",
    });
  }
  try {
    const [row] = await permissionModel.createPermission(roleId, menuId, {
      view_perm: Boolean(view_perm),
      create_perm: Boolean(create_perm),
      edit_perm: Boolean(edit_perm),
      delete_perm: Boolean(delete_perm),
    });
    return res.status(201).json({
      message: "Data berhasil ditambahkan!",
      data: row,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Gagal menambahkan data!",
    });
  }
}

async function update(req, res) {
  const { roleId, menuId, view_perm, create_perm, edit_perm, delete_perm } =
    req.body;
  if (!roleId || !menuId) {
    return res.status(400).json({
      message: "Field Role dan Menu waji diisi",
    });
  }
  try {
    const [row] = await permissionModel.updatePermission(
      req.params.id,
      roleId,
      menuId,
      { view_perm, create_perm, edit_perm, delete_perm },
    );
    return res.status(201).json({
      message: "Data berhasil di ubah!",
      data: row,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Gagal mengubah data!",
    });
  }
}

async function delete_permission(req, res) {
  try {
    const [row] = await permissionModel.deletePermission(req.params.id);
    if (row.length === 0) {
      return res.status(400).json({
        message: "Tidak ada data yang sesuai",
      });
    }
    return res.status(201).json({
      message: "Data berhasil di hapus!",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Data tidak dapat dihapus!",
    });
  }
}

module.exports = {
  index,
  create,
  update,
  delete_permission,
};
