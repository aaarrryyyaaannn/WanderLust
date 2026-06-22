const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');


cloudinary.config({
    cloud_name: "drbxgnnzj",
    api_key: 415823973622684,
    api_secret: "CFu4U3XkuHsswHMpZEJBq0LWeJw"
})


const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'wanderlust_uploads',
    allowedformats: ["png","jpeg","pgp"]     
  },
});


module.exports={
    cloudinary,
    storage,
}