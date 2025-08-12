import instance from './';

const getAll = () => {
  return instance.get("categories")
}

export default {getAll}