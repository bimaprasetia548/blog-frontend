import instance from './';

const create = (data: any) => {
  return instance.post("users", data)
}

type Login = {
  email: string,
  password: string
}

const login = (data: Login) => {
  return instance.post("users/login", data)
}

const findOne = () => {
  return instance.get("users/current")
}

const logout = () => {
  return instance.delete("users/logout")
}


export default {
  create,
  login,
  logout,
  findOne
}
