import Hero from '../components/Hero/Hero.jsx'
import {
  Introduction,
  WhyTsgp,
  ContactInvite,
} from '../components/Home/HomeSections.js'
import WhatWeDoShowcase from '../components/Home/WhatWeDoShowcase.js'
import IndustriesShowcase from '../components/Home/IndustriesShowcase.js'
import SelectedWork from '../components/Home/SelectedWork.js'

const Home = () => (
  <>
    <Hero />
    <Introduction />
    <WhatWeDoShowcase />
    <IndustriesShowcase />
    <SelectedWork />
    <WhyTsgp />
    <ContactInvite />
  </>
)

export default Home