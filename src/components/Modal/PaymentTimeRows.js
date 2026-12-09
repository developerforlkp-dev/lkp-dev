import React from "react";
import { formatTime12h } from "../../utils/timeUtils";
import styles from "./PaymentDetails.module.sass";

const formatStayTime = (value) => formatTime12h(value).replace(/^0(?=\d:)/, "");
const labeledStayTimes = /\bcheck[-\s]?in\s*:\s*(.*?)\s*[,;\u00b7\u2022|\u2013\u2014-]?\s*\bcheck[-\s]?out\s*:\s*(.+)$/i;

const PaymentTimeRows = ({ booking, order, slot }) => {
  const stay = booking?.stayData;
  const rooms = Array.isArray(order?.stayOrderRooms) ? order.stayOrderRooms : [];
  const labeledTimes = [slot, order?.bookingTime, booking?.time, order?.bookingSlot?.name]
    .filter((value) => typeof value === "string")
    .map((value) => value.match(labeledStayTimes))
    .find(Boolean);
  const isStay = stay || order?.stayId != null || rooms.length > 0 || labeledTimes ||
    String(order?.businessInterestCode || booking?.category || "").toUpperCase() === "STAYS";

  if (isStay) {
    const checkIn = formatStayTime(
      order?.checkInTime || order?.checkinTime || order?.check_in_time || labeledTimes?.[1] ||
      order?.startTime || stay?.checkInTime || stay?.checkinTime || stay?.check_in_time || booking?.startTime
    );
    const roomCheckOut = rooms.find((room) => room?.checkOutTime || room?.checkoutTime || room?.check_out_time);
    const checkOut = formatStayTime(
      roomCheckOut?.checkOutTime || roomCheckOut?.checkoutTime || roomCheckOut?.check_out_time ||
      order?.checkOutTime || order?.checkoutTime || order?.check_out_time || labeledTimes?.[2] ||
      order?.endTime || stay?.checkOutTime || stay?.checkoutTime || stay?.check_out_time || booking?.endTime
    );

    if (checkIn || checkOut) {
      return (
        <>
          {checkIn && (
            <div className={styles.row}>
              <span className={styles.label}>Check-in:</span>
              <span className={styles.timeSlotValue}>{checkIn}</span>
            </div>
          )}
          {checkOut && (
            <div className={styles.row}>
              <span className={styles.label}>Check-out:</span>
              <span className={styles.timeSlotValue}>{checkOut}</span>
            </div>
          )}
        </>
      );
    }
  }

  return (
    <div className={styles.timeSlot}>
      <span className={styles.label}>Time Slot:</span>
      <span className={styles.timeSlotValue}>{slot}</span>
    </div>
  );
};

export default PaymentTimeRows;
