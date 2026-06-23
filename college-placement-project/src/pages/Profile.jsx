
import '../CSS/profile.css';
import ProfileLeftSide from '../components/ProfileLeftSide';
import { Outlet } from 'react-router-dom';


export default function Profile() {

  return (
    <div className='flex'>
     
      <ProfileLeftSide/>
  
      <Outlet/>
      
    </div>
  )
}
