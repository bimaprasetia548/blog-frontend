import instance from './';

const fetchComment = (data: any) => {
  return instance.post("comments", data)
}

const getByPostId = (postId: number) => {
  return instance.get("comments/" + postId);
}

const getCommentByParentId = (parentId: number, limit: number, offset: number) => {
  return instance.get(`comments/current?parentId=${parentId}&offset=${offset}&limit=${limit}`)
}

const deleteComment = (id: number) => {
  return instance.delete("comments/" + id)
}

export default {
  fetchComment,
  getByPostId,
  getCommentByParentId,
  deleteComment
}