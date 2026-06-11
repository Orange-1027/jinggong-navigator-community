# 精工领航学业社区

用于主席竞聘展示的公网可部署网站原型。项目使用 Next.js + TypeScript + Tailwind CSS + App Router，所有内容均来自 `data/mock.ts`，没有真实后端、数据库或登录系统。

## 本地运行

```bash
npm install
npm run dev
```

启动后打开终端提示的本地地址即可查看。

## 构建检查

```bash
npm run build
```

通过后会生成 `out/` 静态网站目录，可部署到 Vercel，也可上传到国内对象存储、CDN 或学校服务器。

## 中国大陆网络更稳定的部署方式

如果 `*.vercel.app` 在中国大陆网络下访问不稳定，建议使用静态网站托管：

1. 执行 `npm run build`。
2. 找到生成的 `out/` 文件夹。
3. 将 `out/` 中的所有文件上传到腾讯云 COS、阿里云 OSS、学校服务器或其他国内静态网站托管服务。
4. 静态网站默认首页设置为 `index.html`。
5. 错误页或回退页可设置为 `404.html`。

说明：如果使用中国大陆地域的云服务、CDN 或绑定自有域名，通常需要按平台要求完成 ICP 备案。今晚临时展示可以先使用临时公网隧道或学校已有服务器；长期公开访问建议走备案后的国内云服务或学校域名。

## 上传 GitHub 并部署到 Vercel

重要：当前目录原本包含 PPT、PDF、Word、照片等竞聘材料，已经通过 `.gitignore` 和 `.vercelignore` 排除了这些文件。上传前可以先执行 `git status --short` 检查，确认只包含网站项目文件。

1. 在 GitHub 新建一个仓库，例如 `jinggong-navigator-community`。
2. 在项目目录执行：

```bash
git init
git add .
git status --short
git commit -m "init jinggong navigator community"
git branch -M main
git remote add origin 你的仓库地址
git push -u origin main
```

3. 打开 Vercel，选择 `Add New Project`。
4. 选择 `Import Git Repository`，导入刚才的 GitHub 仓库。
5. Framework Preset 选择 `Next.js`。
6. Build Command 保持 `npm run build`，Install Command 保持 `npm install`，不需要配置环境变量。
7. 点击 `Deploy`，等待构建完成即可获得正式公网访问地址。

## 修改展示数据

所有展示数据集中在 `data/mock.ts`：

- `resources`：学习资料页和首页热门资料。
- `posts`：竞赛经验页和首页最新经验。
- `navigators`：领航员中心和首页本周领航员。
- `categories`：首页核心价值卡片。
- `studyTags` 与 `competitionCategories`：筛选标签和竞赛分类。

修改数组内容后保存，开发环境会自动刷新；部署前重新执行 `npm run build` 做一次检查。

## 页面与交互

- `/` 首页
- `/study` 学习资料库
- `/competition` 竞赛经验专区
- `/navigator` 领航员中心

上传资料、发布经验、申请领航员均为 Demo 弹窗表单。提交后会显示提示：Demo 版本暂不提交，后续将接入学业指导中心审核系统。
