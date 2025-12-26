import React from 'react'
import "./Header.css"
import { FiAlignJustify } from "react-icons/fi";
import { FiGitlab } from "react-icons/fi";
export default function Header() {

  return (
    <div className='header-box'>
      <div className='first-half'>
        <span><FiAlignJustify /></span>
        <div className='first-half-second'>
          <span><FiGitlab /></span>
          <span>Credits:</span>
          <span>12000</span>
        </div>
      </div>
      <div className='second-half'>
        <span><FiGitlab /></span>
        <span><FiGitlab /></span>
        <span><FiGitlab /></span>
        <span><FiGitlab /></span>
        <span><FiGitlab /></span>
      </div>
       </div>
   )
}