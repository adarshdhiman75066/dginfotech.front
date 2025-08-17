import React, { Component } from "react";

class AnimatedCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: props.start || 0,
    };
  }

  componentDidMount() {
    const { start = 0, end, duration = 2000 } = this.props;
    const range = end - start;
    const increment = range / (duration / 30);
    let current = start;

    this.interval = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(this.interval);
      }
      this.setState({ count: Math.floor(current) });
    }, 30);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return <span>{this.state.count}</span>;
  }
}

export default class Stats extends Component {
  render() {
    return (
      <section id="stats" className="stats section light-background">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">

            <div className="col-lg-3 col-md-6">
              <div className="stats-item d-flex align-items-center w-100 h-100">
                <i className="bi bi-laptop color-blue flex-shrink-0" />
                <div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <AnimatedCounter start={0} end={12} duration={1500} />
                    <span style={{ marginLeft: "2px" }}>+</span>
                  </div>
                  <p>Technologies Used</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="stats-item d-flex align-items-center w-100 h-100">
                <i className="bi bi-code-slash color-orange flex-shrink-0" />
                <div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <AnimatedCounter start={0} end={25000} duration={2000} />
                    <span style={{ marginLeft: "2px" }}>+</span>
                  </div>
                  <p>Lines of Code</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="stats-item d-flex align-items-center w-100 h-100">
                <i className="bi bi-people color-green flex-shrink-0" />
                <div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <AnimatedCounter start={0} end={50} duration={1500} />
                    <span style={{ marginLeft: "2px" }}>+</span>
                  </div>
                  <p>Users Engaged</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="stats-item d-flex align-items-center w-100 h-100">
                <i className="bi bi-cup-hot color-pink flex-shrink-0" />
                <div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <AnimatedCounter start={0} end={100} duration={1500} />
                    <span style={{ marginLeft: "2px" }}>+</span>
                  </div>
                  <p>Cups of Coffee</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }
}
