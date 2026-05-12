import React from 'react'

const Footer = () => {
  return (
    
    <div className='footer-section glass-plaque'>
      <section class="row p-4">
        {/* <!-- child 1  --> */}
        <div class="col-md-4 text-white">
          <h2 class="text-center text-warning">About us</h2>
          <p className='text-danger'>White Folks is a website you can buy artefacts from centuries ago. </p>
        </div>
        {/* <!-- child 2  --> */}
        <div class="col-md-4 ">
          <h2 class="text-center text-warning">Contact us</h2>
          <form action="">
            <input type="email" placeholder="Enter Your E-mail" class="form-control" />
            <br /><br />
            <textarea name="" id="" rows="5" cols="30" class="form-control"
              placeholder="leave a comment"></textarea>
            <br /><br />

            <div className='row justify-content-center send-button'>
            <input type="submit" value="Send message " class="btn btn-outline-danger" />
            </div>

          </form>
        </div><br />
        {/* <!-- child 3  --> */}
        <div class="col-md-3">
          <h2 class="text-center text-warning">Stay Connected</h2>
          <a href="https://www.facebook.com">
            <img src="images/download (2).png" alt="fb" width="15%" /> 
          </a>
          <a href="https://www.instagram.com">
            <img src="images/Instagram_icon.png" alt="in" width="15%" />
          </a>
          <a href="https://www.x.com">
            <img src="images/download.png" alt="x" width="15%" />
          </a><br /><br />


          <p className='text-danger'>Your can stay connected to us and could be able to tell us what to do to enhance our services to
            you, our customers.</p>
        </div>
      </section>
    </div>
  )
}

export default Footer