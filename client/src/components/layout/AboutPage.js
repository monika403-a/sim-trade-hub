import React from 'react';

const AboutUs = () => {
  return (
    <div className="container mt-5">
      <h2>About SimTrade Hub</h2>
      <p>
        SimTrade Hub is a paper-trading platform built to practice equity portfolio management,
        order execution, and reacting to market news without real financial risk.
      </p>
      <p>
        Users start with a virtual balance, track price history across listed stocks, place buy,
        sell, and short-sell orders, and compare net worth on the contest leaderboard.
      </p>
      <p>
        Built with React, Redux, Material UI, Express, and MongoDB.
      </p>
    </div>
  );
};

export default AboutUs;
