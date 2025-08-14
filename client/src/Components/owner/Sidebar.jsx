import React, { useState, useEffect } from 'react';
import { assets, dummyUserData, ownerMenuLinks } from '../../assets/assets';
import { NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const SideBar = () => {
  const { user, axios, fetchUser } = useAppContext();
  const location = useLocation();
  const [image, setImage] = useState(null); // store selected file
  const [userImage, setUserImage] = useState(''); // actual user image

  const updateImage = async () => {
    if (image) {
      try {
        const formData = new FormData();
        formData.append('image', image);

        const { data } = await axios.post('/api/owner/update-image', formData);

        if (data.success) {
          await fetchUser(); // reload latest data from DB
          toast.success(data.message);
          setImage('');
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }
    }
  };

  // Move useEffect here, outside functions
  useEffect(() => {
    if (user?.image) {
      setUserImage(user.image);
    }
  }, [user]);

  return (
    <div className='relative min-h-screen md:flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-r border-borderColor text-sm'>
      <div className='group relative'>
        <label htmlFor="image">
          <img
            className='rounded-full w-9 h-9 md:h-14 md:w-14 object-cover'
            src={image ? URL.createObjectURL(image) : userImage || "https://static.vecteezy.com/system/resources/previews/021/548/095/original/default-profile-picture-avatar-user-avatar-icon-person-icon-head-icon-profile-picture-icons-default-anonymous-user-male-and-female-businessman-photo-placeholder-social-network-avatar-portrait-free-vector.jpg"}
            alt="User"
          />
          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
          <div className='absolute hidden top-0 right-0 left-0 bottom-0 bg-black/10 rounded-full group-hover:flex items-center justify-center cursor-pointer'>
            <img src={assets.edit_icon} alt="Edit" />
          </div>
        </label>
      </div>

      {image && (
        <button
          className='absolute top-0 right-0 flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-md cursor-pointer'
          onClick={updateImage}
        >
          Save
          <img src={assets.check_icon} width={13} alt="Check" />
        </button>
      )}

      <p className='mt-2 text-base max-md:hidden'>{user?.name || "owner"}</p>
      <div className='w-full'>
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6
            ${link.path === location.pathname ? 'bg-primary/10 text-primary' : 'text-gray-500'}`}
          >
            <img src={link.path === location.pathname ? link.coloredIcon : link.icon} alt="carIcon" />
            <span className='max-md:hidden'>{link.name}</span>
            <div className={`${link.path === location.pathname && 'bg-primary/50'} w-1.5 h-8 rounded-l right-0 absolute`}></div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
