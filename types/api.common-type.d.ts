declare namespace Api.Common {
  namespace UploadImage {
    type UploadParams = {
      file: File;
      file_key: string;
      file_type: string;
    };

    type UploadRes = {
      url: string;
    };
  }
}
