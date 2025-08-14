import React, { useEffect, useState } from "react";

const ReferralPage = () => {
  const [ticketCount, setTicketCount] = useState(0);
  const referralId = "USER_REF_ID"; // replace with real ID from user profile

  const fetchTickets = async () => {
    try {
      const res = await fetch(
        `https://languagekonnect-backend.onrender.com/api/raffle/${referralId}`
      );
      const data = await res.json();
      setTicketCount(data.tickets);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  const copyReferral = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/signup?ref=${referralId}`
    );
    alert("Referral link copied!");
  };

  useEffect(() => {
    fetchTickets();
    const interval = setInterval(fetchTickets, 300000); // auto-refresh every 5 min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Referral Tracker</h1>
      <p className="mb-2">
        Your Ticket Count: <span className="font-bold">{ticketCount}</span>
      </p>
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={copyReferral}
      >
        Copy Referral Link
      </button>
    </div>
  );
};

export default ReferralPage;
