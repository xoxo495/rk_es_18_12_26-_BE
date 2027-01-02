const menuModel = require("../../models/menus");

async function index(req, res) {
  try {
    const result = await menuModel.viewMenu();
    if (result === 0) {
      return res.status(400).json({
        message: "BAD REQUEST",
      });
    }
    return res.status(200).json({
      message: "OK",
      data: result,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "INTERNAL SERVER ERROR",
    });
  }
}

async function create(req, res) {
  const { menu, url, order, action, icon } = req.body;
  try {
    const result = await menuModel.createMenu({
      menu,
      url,
      order,
      action,
      icon,
    });
    if (!result) {
      return res.status(400).json({
        message: "BAD REQUEST",
      });
    }

    return res.status(201).json({
      message: "CREATED",
      data: result,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "INTERNAL SERVER ERROR",
    });
  }
}

async function update(req, res) {
  const { menu, url, order, actions, icons } = req.body;
  try {
    const result = await menuModel.updateMenu(req.params.id, {
      menu,
      url,
      order,
      actions,
      icons,
    });
    if (!result) {
      return res.status(400).json({
        message: "BAD REQUEST",
      });
    }
    return res.status(201).json({
      message: "CREATED",
      data: result,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "INTERNAL SERVER EROR",
    });
  }
}

async function delete_menu(menuId) {
  try {
    const result = await menuModel.deleteMenu(req.params.id);
    if (!result) {
      return res.status(400).json({
        message: "BAD REQUEST",
      });
    }
    return res.status(200).json({
      message: "OK",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "INTERNAL SERVER ERROR",
    });
  }
}

module.exports = {
  index,
  create,
  update,
  delete_menu,
};
