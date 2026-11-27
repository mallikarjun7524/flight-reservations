/**
 * Generates a beautifully styled flight ticket and opens the browser print dialog
 * so the user can save it as a PDF.
 */
export const downloadTicket = (booking) => {
  const flight = booking.flight;
  const user = booking.user;
  const passengers = booking.passengers || [];

  const status = booking.bookingStatus
    ? booking.bookingStatus.charAt(0).toUpperCase() + booking.bookingStatus.slice(1).toLowerCase()
    : '';

  const statusColor =
    status === 'Confirmed' ? '#16a34a' :
    status === 'Cancelled' ? '#dc2626' :
    status === 'Waiting'   ? '#d97706' : '#64748b';

  const passengerRows = passengers.map((p, i) => `
    <tr>
      <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">${i + 1}</td>
      <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">${p.passengerName}</td>
      <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">${p.age}</td>
      <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">${p.gender}</td>
    </tr>
  `).join('');

  const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Flight Ticket - ${flight?.flightNumber} - Booking #${booking.bookingId}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: #f1f5f9;
      display: flex;
      justify-content: center;
      padding: 40px 20px;
    }
    .ticket {
      width: 700px;
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.12);
    }

    /* ---- Header ---- */
    .ticket-header {
      background: linear-gradient(135deg, #1e3a5f 0%, #3b82f6 100%);
      color: #ffffff;
      padding: 28px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .ticket-header h1 {
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: 1px;
    }
    .ticket-header .booking-id {
      font-size: 0.85rem;
      opacity: 0.85;
      margin-top: 4px;
    }
    .status-badge {
      padding: 6px 18px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.85rem;
      background: rgba(255,255,255,0.2);
      border: 1px solid rgba(255,255,255,0.4);
    }

    /* ---- Route Section ---- */
    .route-section {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 32px;
      border-bottom: 2px dashed #e2e8f0;
    }
    .route-city {
      text-align: center;
      flex: 1;
    }
    .route-city .code {
      font-size: 2rem;
      font-weight: 800;
      color: #1e293b;
    }
    .route-city .city-name {
      font-size: 0.9rem;
      color: #64748b;
      margin-top: 4px;
    }
    .route-city .datetime {
      font-size: 0.8rem;
      color: #94a3b8;
      margin-top: 6px;
    }
    .route-arrow {
      flex: 1;
      text-align: center;
      position: relative;
    }
    .route-arrow .plane-icon {
      font-size: 1.8rem;
      color: #3b82f6;
    }
    .route-arrow .flight-num {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      color: #3b82f6;
      margin-top: 4px;
    }
    .route-arrow .line {
      position: absolute;
      top: 50%;
      left: 10%;
      right: 10%;
      height: 2px;
      background: linear-gradient(90deg, #cbd5e1, #3b82f6, #cbd5e1);
      z-index: 0;
    }
    .route-arrow .content {
      position: relative;
      z-index: 1;
      background: #ffffff;
      display: inline-block;
      padding: 0 12px;
    }

    /* ---- Info Grid ---- */
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0;
      border-bottom: 2px dashed #e2e8f0;
    }
    .info-box {
      padding: 20px 32px;
      border-right: 1px solid #f1f5f9;
      border-bottom: 1px solid #f1f5f9;
    }
    .info-box:nth-child(even) { border-right: none; }
    .info-box .label {
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #94a3b8;
      margin-bottom: 4px;
    }
    .info-box .value {
      font-size: 1rem;
      font-weight: 600;
      color: #1e293b;
    }

    /* ---- Passenger Table ---- */
    .passenger-section {
      padding: 24px 32px;
    }
    .passenger-section h3 {
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #64748b;
      margin-bottom: 12px;
    }
    .passenger-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }
    .passenger-table th {
      background: #f8fafc;
      padding: 10px 12px;
      text-align: left;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #64748b;
      border-bottom: 2px solid #e2e8f0;
    }
    .passenger-table td {
      color: #334155;
      font-weight: 500;
    }

    /* ---- Footer ---- */
    .ticket-footer {
      background: #f8fafc;
      padding: 16px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.75rem;
      color: #94a3b8;
    }
    .ticket-footer .total {
      font-size: 1.2rem;
      font-weight: 800;
      color: #1e293b;
    }

    @media print {
      body { background: #fff; padding: 0; }
      .ticket { box-shadow: none; border-radius: 0; width: 100%; }
    }
  </style>
</head>
<body>
  <div class="ticket">
    <!-- Header -->
    <div class="ticket-header">
      <div>
        <h1>✈ FRS Airlines</h1>
        <div class="booking-id">Booking ID: #${booking.bookingId}</div>
      </div>
      <div class="status-badge" style="color:${statusColor}; border-color:${statusColor}40; background:${statusColor}15;">
        ${status}
      </div>
    </div>

    <!-- Route -->
    <div class="route-section">
      <div class="route-city">
        <div class="code">${flight?.sourceAirport?.airportCode || '---'}</div>
        <div class="city-name">${flight?.sourceAirport?.city || ''}</div>
        <div class="datetime">${flight?.departureTime ? new Date(flight.departureTime).toLocaleString() : ''}</div>
      </div>
      <div class="route-arrow">
        <div class="line"></div>
        <div class="content">
          <div class="plane-icon">✈</div>
          <span class="flight-num">${flight?.flightNumber || ''}</span>
        </div>
      </div>
      <div class="route-city">
        <div class="code">${flight?.destinationAirport?.airportCode || '---'}</div>
        <div class="city-name">${flight?.destinationAirport?.city || ''}</div>
        <div class="datetime">${flight?.arrivalTime ? new Date(flight.arrivalTime).toLocaleString() : ''}</div>
      </div>
    </div>

    <!-- Info Grid -->
    <div class="info-grid">
      <div class="info-box">
        <div class="label">Customer Name</div>
        <div class="value">${user?.fullName || 'N/A'}</div>
      </div>
      <div class="info-box">
        <div class="label">Email</div>
        <div class="value">${user?.email || 'N/A'}</div>
      </div>
      <div class="info-box">
        <div class="label">Airplane</div>
        <div class="value">${flight?.airplane?.airplaneName || 'N/A'} (${flight?.airplane?.airplaneRegistration || ''})</div>
      </div>
      <div class="info-box">
        <div class="label">Class</div>
        <div class="value">${booking.classType}</div>
      </div>
      <div class="info-box">
        <div class="label">Booking Date</div>
        <div class="value">${new Date(booking.bookingDate).toLocaleString()}</div>
      </div>
      <div class="info-box">
        <div class="label">Total Passengers</div>
        <div class="value">${booking.totalPassengers}</div>
      </div>
    </div>

    <!-- Passengers -->
    <div class="passenger-section">
      <h3>Passenger Details</h3>
      <table class="passenger-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          ${passengerRows || '<tr><td colspan="4" style="padding:12px; color:#94a3b8;">No passenger details available</td></tr>'}
        </tbody>
      </table>
    </div>

    <!-- Footer -->
    <div class="ticket-footer">
      <div>Generated on ${new Date().toLocaleString()}</div>
      <div>
        <span style="color:#64748b;">Total Amount:</span>
        <span class="total"> Rs. ${booking.totalAmount}</span>
      </div>
    </div>
  </div>

  <script>
    window.onload = function() { window.print(); };
  </script>
</body>
</html>
  `;

  const printWindow = window.open('', '_blank');
  printWindow.document.write(html);
  printWindow.document.close();
};
