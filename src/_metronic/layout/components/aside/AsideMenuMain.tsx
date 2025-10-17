
import { AsideMenuItem } from './AsideMenuItem'
import { useNavigate } from 'react-router-dom'
export function AsideMenuMain() {
  const navigate = useNavigate()
  const handleLogout = () => {

    console.log("Logout ....>>>")
    // dispatch(logout())
    localStorage.removeItem('token');
    navigate('/')
  }

  return (
    <>
      {/* <AsideMenuItem to='/categories' title='Categories' hasBullet={true} /> */}
      <AsideMenuItem to='/dashboard' title='Dashboard' hasBullet={true} />
      <AsideMenuItem to='/users' title='Users' hasBullet={true} />
      
      {/* <AsideMenuItem to='/test-events' title='Test Events' hasBullet={true} /> */}

    </>
  )
}
