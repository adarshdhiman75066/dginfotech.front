import React, { Component } from "react";
import Navbar from "../../components/navbar";
import Hero from "../../components/hero";
import About from "../../components/about";
import Footer from "../../components/footer";
import Stats from "../../components/stats";
import Services from "../../components/services";
import Clients from "../../components/clients";
import Features from "../../components/features";
import Testimonials from "../../components/testimonials";


export default class Lander extends Component {
  componentDidMount() {
    // Ping localhost on load
    fetch("https://host-dginfotech-back.onrender.com/ping")
      .then((res) => res.json())
      .then((data) => {
        console.log("Ping response:", data);
      })
      .catch((err) => {
        console.error("Ping failed:", err);
      });
  }

  render() {
    return (
      <div>
        <Navbar />
        <Hero />
        <About />
        <Stats />
        <Clients />
        <Features />
        <Services />
        <Testimonials />
        
        <Footer />
      </div>
    );
  }
}
