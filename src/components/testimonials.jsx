import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default class Testimonials extends React.Component {
  render() {
    return (
      <section
        id="testimonials"
        className="testimonials section dark-background"
      >
        <img
          src="assets/img/testimonials-bg.jpg"
          className="testimonials-bg"
          alt="service-image"
        />
        <div className="container" data-aos="fade-up" data-aos-delay={100}>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            spaceBetween={30}
            loop={true}
            className="mySwiper"
          >
            {[
              {
                name: "Rajesh Sharma",
                role: "CEO & Founder",
                img: "assets/img/testimonials/testimonials-1.jpg",
                text: "DGInfo.Tech has been a true partner in our growth. The team understood our vision and delivered a website that not only looks modern but also performs seamlessly. Their professionalism and timely support made the entire process effortless.",
              },
              {
                name: "Priya Mehta",
                role: "UI/UX Designer",
                img: "assets/img/testimonials/testimonials-2.jpg",
                text: "As a designer, I was very particular about the look and feel of my portfolio site. The team delivered exactly what I had in mind, with a sleek interface and smooth navigation. I couldn’t be happier with the result.",
              },
              {
                name: "Anita Iyer",
                role: "Boutique Owner",
                img: "assets/img/testimonials/testimonials-3.jpg",
                text: "Running a small business means I need reliable digital support. DGInfo.Tech built an e-commerce platform that’s easy for my customers to use and simple for me to manage. Sales have improved significantly since launch!",
              },
              {
                name: "Arjun Nair",
                role: "Freelance Developer",
                img: "assets/img/testimonials/testimonials-4.jpg",
                text: "I collaborated with DGInfo.Tech on a client project and was impressed by their technical expertise. From backend APIs to frontend polish, they worked with precision and speed. Looking forward to working with them again.",
              },
              {
                name: "Vikram Malhotra",
                role: "Entrepreneur",
                img: "assets/img/testimonials/testimonials-5.jpg",
                text: "Launching a startup is challenging, but DGInfo.Tech made it easier by handling all our digital needs—website, app, and even marketing. Their team is approachable, innovative, and truly invested in our success.",
              },
            ].map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-item text-center">
                  <img
                    src={testimonial.img}
                    className="testimonial-img"
                    alt="testimonial"
                  />
                  <h3>{testimonial.name}</h3>
                  <h4>{testimonial.role}</h4>
                  <div className="stars">
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                    <i className="bi bi-star-fill" />
                  </div>
                  <p>
                    <i className="bi bi-quote quote-icon-left" />
                    <span>{testimonial.text}</span>
                    <i className="bi bi-quote quote-icon-right" />
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    );
  }
}
