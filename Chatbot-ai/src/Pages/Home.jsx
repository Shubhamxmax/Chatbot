import React from 'react'
import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { GoPlus } from "react-icons/go";
import { FaArrowUp } from "react-icons/fa6";
import "../App.css"

function Home() {
  return (
    <div className='Home'>
      <nav>
         <div className='logo'>
            Smart AI Bot
         </div>
      </nav>
      <div className="hero">
        <span id="tag">What's on your mind today?</span>
        <div className="cate">
          <div className="upImg">
             <RiImageAddLine />
             <span>Upload Image</span> 
          </div>
          <div className="genImg">
             <RiImageAiLine /> 
             <span>Genrate Image</span>
          </div>
          <div className="chat">
             <MdOutlineChatBubbleOutline />
             <span>Chat</span>
          </div>
        </div>
      </div>

      <form action="" className="input-box">
        <button id="add">
          <GoPlus />
        </button>
        <input type="text" placeholder='Ask Something...' />
        <button id="submit">
          <FaArrowUp />
        </button>
      </form>
    </div>
  )
}

export default Home