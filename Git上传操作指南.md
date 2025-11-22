# Git 上传代码到 GitHub 操作指南

## 📋 前提条件

1. ✅ 已安装 Git（你已经有了）
2. ✅ 已有 GitHub 账号
3. ✅ 已创建 GitHub 仓库：https://github.com/zjq-1017/-.git

---

## 🚀 操作步骤

### 方法一：首次上传（推荐）

#### 步骤 1：打开命令行工具

在项目目录 `C:\Users\34654\Desktop\微信小程序` 中，右键选择"Git Bash Here"或在 PowerShell/CMD 中进入该目录。

#### 步骤 2：初始化 Git 仓库（如果还没有初始化）

```bash
git init
```

#### 步骤 3：配置 Git 用户信息（如果还没有配置）

```bash
git config user.name "你的GitHub用户名"
git config user.email "你的GitHub邮箱"
```

或者全局配置（推荐）：

```bash
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"
```

#### 步骤 4：添加远程仓库

```bash
git remote add origin https://github.com/zjq-1017/-.git
```

如果之前已经添加过，可以使用：

```bash
git remote set-url origin https://github.com/zjq-1017/-.git
```

#### 步骤 5：添加所有文件到暂存区

```bash
git add .
```

#### 步骤 6：提交代码

```bash
git commit -m "初始提交：饭搭子小程序"
```

#### 步骤 7：推送到 GitHub

```bash
git push -u origin main
```

如果默认分支是 `master`，使用：

```bash
git push -u origin master
```

---

### 方法二：如果仓库已经有内容

如果 GitHub 仓库已经有内容（比如 README.md），需要先拉取：

#### 步骤 1：拉取远程代码

```bash
git pull origin main --allow-unrelated-histories
```

或者如果是 master 分支：

```bash
git pull origin master --allow-unrelated-histories
```

#### 步骤 2：解决冲突（如果有）

如果有冲突，需要手动解决冲突后再继续。

#### 步骤 3：添加文件

```bash
git add .
```

#### 步骤 4：提交

```bash
git commit -m "上传饭搭子小程序代码"
```

#### 步骤 5：推送

```bash
git push -u origin main
```

---

## 🔐 身份验证

### 方式一：使用 Personal Access Token（推荐）

1. 在 GitHub 上生成 Token：
   - 进入 GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - 点击 "Generate new token"
   - 选择权限（至少需要 `repo` 权限）
   - 复制生成的 token

2. 推送时使用 token 作为密码：
   ```bash
   # 用户名输入你的 GitHub 用户名
   # 密码输入刚才生成的 token
   git push -u origin main
   ```

### 方式二：使用 SSH（推荐用于长期使用）

1. 生成 SSH 密钥：
   ```bash
   ssh-keygen -t ed25519 -C "你的邮箱"
   ```

2. 复制公钥内容：
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

3. 在 GitHub 上添加 SSH 密钥：
   - GitHub → Settings → SSH and GPG keys → New SSH key
   - 粘贴公钥内容

4. 修改远程仓库地址为 SSH：
   ```bash
   git remote set-url origin git@github.com:zjq-1017/-.git
   ```

5. 推送：
   ```bash
   git push -u origin main
   ```

---

## 📝 完整命令示例

```bash
# 1. 进入项目目录
cd "C:\Users\34654\Desktop\微信小程序"

# 2. 初始化 Git（如果还没有）
git init

# 3. 配置用户信息（如果还没有配置）
git config user.name "zjq-1017"
git config user.email "你的邮箱@example.com"

# 4. 添加远程仓库
git remote add origin https://github.com/zjq-1017/-.git

# 5. 添加所有文件
git add .

# 6. 提交
git commit -m "初始提交：饭搭子小程序完整代码"

# 7. 推送到 GitHub
git push -u origin main
```

---

## 🔄 后续更新代码

以后每次修改代码后，使用以下命令更新：

```bash
# 1. 查看修改状态
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述你的修改内容"

# 4. 推送到 GitHub
git push
```

---

## ⚠️ 常见问题

### 问题 1：提示 "fatal: not a git repository"

**解决方法**：
```bash
git init
```

### 问题 2：提示 "remote origin already exists"

**解决方法**：
```bash
git remote remove origin
git remote add origin https://github.com/zjq-1017/-.git
```

### 问题 3：提示 "Authentication failed"

**解决方法**：
- 使用 Personal Access Token 代替密码
- 或配置 SSH 密钥

### 问题 4：提示 "failed to push some refs"

**解决方法**：
```bash
# 先拉取远程代码
git pull origin main --rebase

# 再推送
git push -u origin main
```

### 问题 5：分支名称不匹配

**解决方法**：
```bash
# 查看当前分支
git branch

# 如果当前是 master，但远程是 main
git branch -M main
git push -u origin main
```

---

## 📌 注意事项

1. **不要上传敏感信息**：
   - `.gitignore` 已经配置好了，会忽略 `node_modules`、`unpackage` 等目录
   - 不要上传包含密码、API密钥等敏感信息的文件

2. **提交信息要清晰**：
   - 使用有意义的提交信息，方便以后查看历史

3. **定期推送**：
   - 建议每次完成一个功能就推送一次，不要积累太多修改

4. **分支管理**：
   - 主分支：`main` 或 `master`
   - 开发分支：可以创建 `dev` 分支进行开发

---

## 🎯 快速命令参考

```bash
# 查看状态
git status

# 查看远程仓库
git remote -v

# 查看提交历史
git log

# 查看分支
git branch

# 创建新分支
git checkout -b dev

# 切换分支
git checkout main

# 合并分支
git merge dev
```

---

## 📚 参考资源

- [Git 官方文档](https://git-scm.com/doc)
- [GitHub 帮助文档](https://docs.github.com/)
- [Git 常用命令](https://git-scm.com/docs)

---

**祝你上传成功！** 🎉

