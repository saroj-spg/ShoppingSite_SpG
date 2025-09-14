import React from 'react';
import { Button } from '../ui/button';
import { Menu, LogOut } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logoutUser } from '@/store/auth-slice';
import { useNavigate } from 'react-router-dom';

const AdminHeader = ({ setOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const handleLogout = () => {
    dispatch(logoutUser())
      .unwrap()
      .then((res) => {
        console.log('Logout successful:', res);
        navigate('/shop/home'); 
      })
      .catch((err) => {
        console.error('Logout failed:', err);
      });
  };

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-background shadow-sm backdrop-blur-md">
      <Button
        onClick={() => setOpen(true)}
        className="lg:hidden sm:block shadow-md p-2 rounded-xl bg-white/70 hover:bg-white"
      >
        <Menu className="text-muted-foreground" />
        <span className="sr-only">Toggle Menu</span>
      </Button>

      <div className="flex flex-1 justify-end">
        <Button
          onClick={handleLogout}
          className="inline-flex gap-2 items-center rounded-xl px-4 py-2 text-sm font-medium shadow-md bg-white/70 hover:bg-white"
        >
          <LogOut className="text-muted-foreground" />
          Logout
        </Button>
      </div>
    </header>
  );
};

export default AdminHeader;
