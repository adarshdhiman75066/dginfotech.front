import React, { Component } from 'react';

export default class Footer extends Component {
  render() {
    const year = new Date().getFullYear(); // ✅ define year

    return (
      <div>
        <footer className="main-footer">
          <strong>
            Copyright © {year}{' '}
            DG InfoTech
          </strong>{' '}
          All rights reserved.
          <div className="float-right d-none d-sm-inline-block">
            {/* You can add version info or something here */}
          </div>
        </footer>
      </div>
    );
  }
}
