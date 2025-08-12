import instance from './';

const getAll = () => {
  return instance.get("posts")
}

const create = (data: any) => {
  return instance.post("posts", data)
}

const getDetail = (slug: string | string[]) => {
  return instance.get("posts/" + slug)
}

export default { getAll, create, getDetail }