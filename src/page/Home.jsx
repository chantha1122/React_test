import React from 'react'
import hero from '../assets/hero.png'
import { Body } from '../components/Body'
export const Home = () => {
  return (
    <div class="text-center">
      <img src={hero} alt="Hero" />
      <Body/>
    </div>
    
  )
}
