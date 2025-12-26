import React from 'react'
import "./SideBar.css"
import { MdOutlineDashboard } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
export default function SideBar() {
  return (
    <div className='main-sidebar'>
      <div className='leadflow-box'>
        <div className='leadflow-container'>
          <div className='l'>L</div>
          <div className='leadflow'>LeadFlow</div>
       </div>
      </div>
      <div className='main-sidebar'>
        <div className='sidebar-box'>
          <button>Get Started</button>
          <div className='sidebar-text'>
            <div  className='sidebar-text-box'>
              <span className='text'>Dashboard</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Lead Generation</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Lead Management</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Lead Automation</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>AI Suit</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Operations</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Inbox</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Calender</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Finance</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Community</span>
              <span className='icon'><MdOutlineDashboard /></span>
            </div> 
            <div  className='sidebar-text-box'>
              <span className='text'>Settings</span>
              <span className='icon'><IoSettingsOutline /></span>
            </div> 
              </div>
             </div>
      </div>
   </div>
   )
}