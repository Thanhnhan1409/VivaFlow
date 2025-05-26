const CLOUD_NAME = import.meta.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'doxcb6lhc';
const UPLOAD_PRESET = import.meta.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'vivaflow-upload-cr4aun3r';
export type UploadResponse = {
  success: boolean;
  url?: string;
  public_id?: string;
  data?: any;
  error?: string;
};

export const uploadToCloudinary = async (file: any): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        url: data.secure_url,
        public_id: data.public_id,
        data,
      };
    } else {
      return {
        success: false,
        error: data.error.message,
      };
    }
  } catch (error: any) {
    return {
      success: false,
      error: error?.message,
    };
  }
};
