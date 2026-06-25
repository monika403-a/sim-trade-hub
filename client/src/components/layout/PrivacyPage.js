import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mt-5">
      <h2>Privacy Policy</h2>
      <p>
        SimTrade Hub stores only the account details and simulated trading records needed to run
        virtual portfolios and leaderboard rankings.
      </p>
      <p>
        Authentication tokens are kept in browser local storage for active sessions, and no real
        brokerage or payment data is collected.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
