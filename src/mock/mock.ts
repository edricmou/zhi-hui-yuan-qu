import Mock from "mockjs";

Mock.mock("https://www.demo.com/login", "post", () => {
  return {
    code: 200,
    msg: "success",
    data: {
      id: 13324,
      name: "@mockname",
      token: "mocktoken123456",
    },
  };
});
