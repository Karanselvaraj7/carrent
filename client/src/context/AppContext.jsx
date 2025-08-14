import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Set baseURL globally
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

// 1. Create context
export const AppContext = createContext();

// 2. Create provider component
export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [cars, setCars] = useState([]);

  // Fetch logged-in user data
const fetchUser = async () => {
  try {
    const token = localStorage.getItem("token");
    



const res = await axios.get("/api/user/data", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});


    
    setUser(res.data.user);
  } catch (err) {
    console.error("Error fetching user", err.response?.data || err.message);
  }
};



  // Fetch all available cars
  const fetchCars = async () => {
    try {
      const { data } = await axios.get('/api/user/cars');
      data.success ? setCars(data.cars) : toast.error(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  // Log out the user
  const logOut = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsOwner(false);
    axios.defaults.headers.common['Authorization'] = '';
    toast.success('You have been logged out');
    navigate('/');
  };

  // On app load: get token from localStorage, set it, and fetch user + cars
  useEffect(() => {
    const token = localStorage.getItem('token')
    setToken(token)
  }, []);

  // If token changes later (e.g., after login), set header and refetch user
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
      fetchCars(); // optional: depends on use case 
    }
  }, [token]);

  const value = {
    navigate,
    currency,
    token,
    setToken,
    user,
    setUser,
    isOwner,
    setIsOwner,
    showLogin,
    setShowLogin,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
    cars,
    setCars,
    toast,
    axios,
    logOut,
    fetchUser,
    fetchCars,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// 3. Custom hook
export const useAppContext = ()=> {
  return useContext(AppContext)
}
