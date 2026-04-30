export const storageAPI = {
  key: "users",

  set(user) {
    let users = this.get();
    users.push(user);
    window.localStorage.setItem(this.key, JSON.stringify(users));
  },

  get() {
    const users = window.localStorage.getItem(this.key);
    return users ? JSON.parse(users) : [];
  },

  remove() {
    window.localStorage.removeItem(this.key);
  },

  getUsersArray() {
    let users = this.get();
    return users.map((ls) => ({
      ...ls,
      source: "localStorage",
    }));
  },
};
