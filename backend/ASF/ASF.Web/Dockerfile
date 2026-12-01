# 用于运行已发布（dotnet publish）的产物；项目目标框架为 net10.0
FROM mcr.microsoft.com/dotnet/aspnet:10.0
# 复制项目到镜像的根目录中
COPY . /dockernode/dotnet
# 启动容器时，进入的目录
WORKDIR /dockernode/dotnet
# Program.cs 固定监听 http://*:5900
EXPOSE 5900
ENTRYPOINT [ "dotnet", "ASF.Web.dll" ]
