import Mock from "mockjs";
// 设置响应有200-300的延时，模拟正常的网络请求
Mock.setup({
  timeout: "200-600",
});
Mock.mock("https://www.demo.com/login", "post", (request: any) => {
  const { username, password } = JSON.parse(request.body);
  if (username === 'admin' && password === 'abc123456') {
    return {
      code: 200,
      msg: "success",
      data: {
        id: 13324,
        name: "@admin",
        token: "mocktokenabc123456",
      },
    };
  } else {
    return {
      code: 400,
      msg: "账号或密码错误",
    };
  }
});
