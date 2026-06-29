import React from 'react'
import Hero from './components/hero'
import NosgGames from './components/nosGames'
import Microbiome from './components/microbio'
import Apropos from './components/apropos'
import Products from './components/products'
import Ecouter from './components/ecouter'
import Oeil from './components/oeil';
import Dermatech from './components/dermatech';
import Influencers from './components/influencers';
function Home() {
  return (
    <div className='bg-white'>
      <Hero />
      <NosgGames />
      <Microbiome />
      <Apropos />
      <Products />
      <Ecouter />
      <Oeil />
      <Dermatech />
      <Influencers />
    </div>
  )
}

export default Home
