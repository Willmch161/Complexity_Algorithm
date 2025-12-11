module.exports = {
  authenticate: (username, password) => {
    if (username === "liam" && password === "pass") {
      return { ok: true, token: "abc123" };
    }
    return { ok: false, error: "Wrong credentials" };
  }
};