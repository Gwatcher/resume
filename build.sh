#!/bin/bash
# OE 流水线注入 NODE_ENV 区分环境：
#   NODE_ENV=dev  → 测试环境，产物推 CDN /static/acode_projects_static/项目名/dev/
#   NODE_ENV=prod → 线上环境，产物推 CDN /static/yipei_ai_projects_static/项目名/
ENV=${NODE_ENV:-dev}
if [ "$ENV" != "dev" ] && [ "$ENV" != "prod" ]; then
  echo "===== NODE_ENV 取值异常: $ENV（期望 dev 或 prod）====="
  exit 1
fi
echo "build env: $ENV (NODE_ENV=$NODE_ENV)"

source ~/.nvm/nvm.sh
nvm install v22.19.0
nvm use v22.19.0


node -v

rm -rf output

# 项目名（OE 注入 PROJECT_NAME；npm script 里 $PROJECT_NAME 拼进 VITE_BASE）
export PROJECT_NAME=${PROJECT_NAME:-"devtest"}

# 产物输出目录 + CDN 路径段按环境分（必须与 npm script 的 VITE_BASE 一致，否则 CDN 资源 404）
#   dev  → acode_projects_static/项目名/
#   prod → yipei_ai_projects_static/项目名/
if [ "$ENV" = "dev" ]; then
  CDN_SEGMENT="acode_projects_static"
  PROJECT_DIR_NAME="${PROJECT_NAME}"
else
  CDN_SEGMENT="yipei_ai_projects_static"
  PROJECT_DIR_NAME="${PROJECT_NAME}"
fi

npm install
npm run build:$ENV

ret=$?
if [ $ret -ne 0 ]; then
    echo "===== build ${PROJECT_NAME} ($ENV) failed ====="
    exit $ret
else
    echo -n "===== build ${PROJECT_NAME} ($ENV) successfully! ====="
fi

# ==============================================================================
# 按项目+环境隔离产物，避免 dev/prod 互相覆盖
# ==============================================================================

# 确保 output 目录和以项目名命名的子目录存在
mkdir -p output/dist/${PROJECT_DIR_NAME}

# 将打包好的 dist 目录内容，全部拷贝到以项目名命名的文件夹中
cp -r dist/* output/dist/${PROJECT_DIR_NAME}/
cp package.json output/dist/${PROJECT_DIR_NAME}/

# 此时推包工具只需要将 output 目录下的内容推送到 CDN 即可
# CDN 访问路径将会是: .../static/${CDN_SEGMENT}/${PROJECT_DIR_NAME}/index.html
