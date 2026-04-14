 import './App.css'
import Footer from './components/Footer/Footer'
 import Nav from './components/Nav/Nav'
import Navigate from './components/Navigate/Navigate'
import Frequently from './components/Frequently/Frequently'
import Hero from './components/Hero/Hero'
import NavImg from './components/NavImg/NavImg'
import Benefits from './components/Benefits/Benefits'
import TestimonialsSlider from './components/TestimonialSlider/TestimonialSlider'
 function App() {
   return (
     <>
    <NavImg/>
       <Nav logo="/assets/img/Logo.png"  />
       <Hero
       image="assets/img/Image Container.png"
       par="Welcome to Little Learners Academy"
       title="Where Young Minds Blossom and Dreams Take Flight. " 
        description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
       />
       
       <Benefits/>
       <TestimonialsSlider/>
       <Frequently/>
       <Navigate/>
   <Footer/>
     
     </>
   )
 }
 
 export default App
 