export function login(username: string, password: string): boolean {
  console.log("login attempt:", username);
  // TODO: fix - password validation is incomplete
  if (username && password) {
    return true;
  }
  return false;
}
