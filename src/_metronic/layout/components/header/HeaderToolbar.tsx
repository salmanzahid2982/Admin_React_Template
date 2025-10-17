/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect, useRef, useState } from 'react'
import noUiSlider, { target } from 'nouislider'
import { useLayout } from '../../core'
import { KTIcon, SOCKET_ENDPOINT } from '../../../helpers'
import { DefaultTitle } from './page-title/DefaultTitle'
import { ThemeModeSwitcher } from '../../../partials'
import { Dropdown } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import socketIOClient from "socket.io-client";
import { io } from 'socket.io-client';
// import { useDispatch, useSelector } from 'react-redux'
// import { setNotificationCount } from '../../../../app/redux/features/notification/notificationSlice'
const HeaderToolbar = () => {
  const { classes } = useLayout();
  const [status, setStatus] = useState<string>('1')
  const navigate = useNavigate();
  const socket: any = useRef(null);


  const handleLogout = () => {
    localStorage.removeItem('token'); // or whatever key you're using
    window.location.href = '/';
  };

  const handleChangePassword = () => {
    navigate('/change-password');
  }

  useEffect(() => {
    const socket = io(SOCKET_ENDPOINT, {
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Connected to WebSocket:', socket.id);
    });

    // socket.on("test", (data: any) => {
    //   console.log('data==>++++++', data)
    //   dispatch(setNotificationCount(notificationCount + 1));
    // });

    return () => {
      socket.disconnect();
    };

  }, []);

  const handleNotifications = () => {
    // dispatch(setNotificationCount(0));// clear the counter
    navigate('/notifications');
  };

  useEffect(() => {
    const slider: target = document.querySelector('#kt_toolbar_slider') as target
    const rangeSliderValueElement: Element | null = document.querySelector(
      '#kt_toolbar_slider_value'
    )

    if (!slider) {
      return
    }

    slider.innerHTML = ''

    noUiSlider.create(slider, {
      start: [5],
      connect: [true, false],
      step: 1,
      range: {
        min: [1],
        max: [10],
      },
    })

    slider.noUiSlider?.on('update', function (values: any, handle: any) {
      if (!rangeSliderValueElement) {
        return
      }

      rangeSliderValueElement.innerHTML = parseInt(values[handle]).toFixed(1)
    })
  }, [])

  return (
    <div className='toolbar d-flex justify-content-end pe-4'>
      {/* <div style={{ position: 'relative', display: 'inline-block' }}>
        <button
          onClick={handleNotifications}
          className='notification'
          style={{ position: 'relative', background: 'none', border: 'none', padding: 0 }}
        >
          <i className="bi bi-bell-fill" style={{
            fontSize: 20,
            color: '#fff'
          }}></i> */}

          {/* {notificationCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 2,
                right: 2,
                width: 8,
                height: 8,
                background: 'linear-gradient(90deg, rgb(106, 133, 241) 0%, rgb(66, 227, 227) 100%)',
                borderRadius: '50%',
                display: 'inline-block',
                border: '1px solid white',
              }}
            ></span>
          )} */}
        {/* </button>
      </div> */}

      {/* <div className='notification-wrapper'>
        <button onClick={() => handleNotifications()} className='notification'><i className="bi bi-bell-fill"></i></button>
        {notificationCount > 0 && (
          <span className='counter'>{notificationCount}</span>
        )}
      </div> */}
      <Dropdown className='profileToggle'>
        <Dropdown.Toggle className='d-flex gap-2 align-items-center' id="dropdown-basic">
          <h4 >Admin</h4>
          {/* <img src='/media/avatars/blank.png' alt='blank'/> */}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item onClick={handleChangePassword}>
            <i className="bi bi-box-arrow-right text-black"></i> Change Password
          </Dropdown.Item>
          <Dropdown.Item onClick={handleLogout}>
            <i className="bi bi-box-arrow-right text-black"></i> Logout
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  )
}

export { HeaderToolbar }
