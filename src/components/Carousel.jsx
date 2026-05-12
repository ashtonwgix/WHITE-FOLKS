import React from 'react'

const Carousel = () => {
    return (
        <section>
            <div class="col-md-12">
                {/* <!-- add a division with carousel content  --> */}
                <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                    {/* <!-- inner division --> */}
                    <div class="carousel-inner">
                        {/* <!-- division with image 1  --> */}
                        <div class="carousel-item active">
                            <img src="images/original.webp" alt="slide 1" style={{ width: "100%", height: "350px", objectfit: "cover" }} />
                        </div>

                        {/* <!-- division with image 2  --> */}
                        <div class="carousel-item">
                            <img src="images/photo0jpg.jpg" alt="slide 2" style={{ width: "100%", height: "350px", objectfit: "cover" }} />
                        </div>

                        {/* <!-- division with image 3 --> */}
                        <div class="carousel-item">
                            <img src="images/Group_43_2.webp" alt="slide 3" style={{ width: "100%", height: "350px", objectfit: "cover" }} />
                        </div>

                        {/* <!-- division with image 4 --> */}
                        <div class="carousel-item">
                            <img src="images/caption.jpg" alt="slide 4" style={{ width: "100%", height: "350px", objectfit: "cover" }} />
                        </div>




                    </div>
                    {/* <!-- previous contol  --> */}
                    <a href="#mycarousel" data-bs-slide="prev" class="carousel-control-prev">
                        <span class="carousel-control-prev-icon bg-warning"></span>
                    </a>
                    {/* <!-- next control  --> */}
                    <a href="#mycarousel" data-bs-slide="next" class="carousel-control-next">
                        <span class="carousel-control-next-icon bg-warning"></span>
                    </a>
                </div>
            </div>
        </section>

    )
}

export default Carousel



