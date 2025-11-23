import { fileURLToPath } from "url";
import inquirer from "inquirer";
import fs from "fs";
import path from "path";
const fsPromises = fs.promises;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function listDirectories(directoryPath) {
  try {
    const entries = fs.readdirSync(directoryPath, {
      withFileTypes: true
    });
    const directories = entries
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name);
    return directories;
  } catch (error) {
    console.error(`读取目录失败: ${directoryPath}`, error);
  }
}

async function copyDirectory(src, dest) {
  try {
    // 确保目标目录存在
    await fsPromises.mkdir(dest, { recursive: true }).catch(err => {
      if (err.code !== "EEXIST") throw err; // 忽略目录已存在的错误
    });

    // 读取源目录的内容
    const files = await fsPromises.readdir(src, { withFileTypes: true });

    for (const file of files) {
      const srcPath = path.join(src, file.name);
      const destPath = path.join(dest, file.name);

      if (file.isDirectory()) {
        // 如果是目录，递归调用 copyDirectory
        await copyDirectory(srcPath, destPath);
      } else {
        // 如果是文件，使用 copyFile 复制
        await fsPromises.copyFile(srcPath, destPath);
      }
    }
  } catch (error) {
    console.log(error);
  }
}

function checkMkdirExists(path) {
  return fs.existsSync(path);
}

const viewsDirList = listDirectories(
  path.resolve(__dirname, "../../src/views")
);

viewsDirList.push("不选择目录，直接创建");

const questions = [
  {
    type: "list",
    name: "crud-which-dir",
    message: "想要创建在那个目录下？",
    choices: viewsDirList,
    loop: false,
    default: ""
  },
  {
    type: "input",
    name: "dir-name",
    message: "请输入crud目录名:",
    validate(value) {
      return !value.length ? new Error("目录名不能为空") : true;
    }
  },
  {
    type: "list",
    name: "crud-type",
    message: "你想要创建的模板类型？",
    choices: ["弹窗式", "抽屉", "表格内编辑", "纯表格（无新增和编辑弹窗）"],
    default: "弹窗式"
  }
  // {
  //   type: "list",
  //   name: "crud-language",
  //   message: "你想要使用的语言？",
  //   choices: ["js", "ts"],
  //   default: "ts"
  // }
];

const generateCrudDir = async () => {
  const answers = await inquirer.prompt(questions);
  console.log(answers);

  const tempType =
    answers["crud-type"] === "弹窗式"
      ? "dialog"
      : answers["crud-type"] === "抽屉"
        ? "drawer"
        : answers["crud-type"] === "表格内编辑"
          ? "table-edit"
          : "only-table";

  // const tempLanguage = answers["crud-language"];
  const tempLanguage = "ts";

  const from = path.resolve(
    __dirname,
    `../../src/views/template/${tempLanguage}/${tempType}`
  );

  const toStr =
    answers["crud-which-dir"] === "不选择目录，直接创建"
      ? answers["dir-name"]
      : `${answers["crud-which-dir"]}/${answers["dir-name"]}`;
  const to = path.resolve(__dirname, `../../src/views/${toStr}`);

  if (checkMkdirExists(to)) {
    throw new Error("目录已存在");
  }

  await copyDirectory(from, to);
  console.log("创建完成！");
};

generateCrudDir();
