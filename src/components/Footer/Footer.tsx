import './Footer.css'
const Footer=() =>{
  const cards =[
    {
   title:"Home",
   links:["Features","Our Testimonials","FAQ"]
    },
    {
      title:"About Us",
      links:["Our Mission","Our Vission","Awards and Recognitions","History","Teachers"]
       },

       {
        title:"Academics",
        links:["Teachers","Gallery"]
         },
         {
          title:"Contact Us",
          links:["Information","Map & Direction"]
           }


  ]
   
  return (
    <>
    <div className='footer'>
      <div className='footer-container'>
        
    <div className='footer-left'>
      <img src='/assets/img/Logo.png' alt='' className='logo'/>
      <p>We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p>
      </div>
    <div className='contact'>
        <img src=''/>
        <p>hello@littlelearners.com</p>
        <img src=''/>
        <p>+91 91813 23 2309</p>
        <img src=''/>
        <p>Somewhere in the World</p>
       
    </div>
    
    </div>
    <div className='footer-links'>
    {cards.map((card,index) => {
            return(
                <div className='link-group' key={index}>
                    <h4>{card.title}</h4>
                    {card.links.map((link,i)=>(
                      <p key={i}>{link}</p>
                    )) 

                    }
                    </div>
                
            )
        })}
    </div>
    
    <div className='footer-bottom'>
        <div className="policies">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
          </div>
          <br/>
          <div className="social">
            <img src="/assets/img"/>|
            <img src="/assets/img"/>|
            <img src="/assets/img"/>|
          </div>
        </div>
    <br/>
    <div className='copyright'>
      <p>Copyright © [2023] Little Learners Academy. All rights reserved.</p>
    </div>
    </div>


    </>
  )
}

export default Footer
