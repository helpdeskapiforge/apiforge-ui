export const emptyStub = {
  name: "New Stub",
  method: "GET",
  path: "/test",
  priority: 5,

  // request match
  queryParams: {},
  headers: {},
  bodyContains: "",
  bodyJson: null,

  // auth
  authEnabled: false,
  authType: "API_KEY",
  authKey: "x-api-key",
  authValue: "",
  authLocation: "HEADER",

  // response
  responseStatus: 200,
  responseHeaders: {
    "Content-Type": "application/json"
  },
  responseBody: "{ \"ok\": true }",

  delayMs: 0
};
