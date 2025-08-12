import instance from './';

type Data = {
  fileType: string,
  fileSize: number
}

const upload = (data: Data) => {
  return instance.post("get-signature", data);
}

export default { upload }