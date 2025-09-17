import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import { FaStamp,FaStore,FaInfoCircle } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
export const NavbarData = () => {
  return [
    {
      title: 'Home',
      path: '/',
      icon: <AiIcons.AiFillHome />,
      cName: 'nav-text',
    },
    {
      title: 'Reports',
      path: '/Reports',
      icon: <IoIcons.IoIosPaper />,
      cName: 'nav-text',
    },
    {
      title: 'Recentpurchase',
      path: '/Recentpurchase',
      icon: <FaIcons.FaCartPlus />,
      cName: 'nav-text',
    },
    {
        title: 'Stock Available',
        path: '/Astock',
        icon: <FaStore />,
        cName: 'nav-text',
      },
    {
      title: 'Messages',
      path: '/Messages',
      icon: <FaIcons.FaEnvelopeOpenText />,
      cName: 'nav-text',
    },
    {
        title: 'Solditems',
        path: '/Solditems',
        icon: <FaStamp/>,
        cName: 'nav-text',
      },
    {
        title: 'Add',
        path: '/Add',
        icon: <MdAddShoppingCart />,
        cName: 'nav-text',
    },
    {
      title: 'Personal info',
      path: '/Info',
      icon: <FaInfoCircle />,
      cName: 'nav-text',
    },
    
    {
      title: 'Support',
      path: '/Support',
      icon: <IoIcons.IoMdHelpCircle />,
      cName: 'nav-text',
    },
    
  ];
};
