const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/Booking');

const createOrder = async (req, res) => {
  try {
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: req.body.amount * 100, // amount in smallest currency unit
      currency: "INR",
      receipt: "receipt_order_" + Date.now(),
    };

    const order = await instance.orders.create(options);
    if (!order) return res.status(500).send("Some error occured");

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      const booking = await Booking.findById(bookingId).populate('user').populate('court').populate('slot');
      if(booking) {
        booking.paymentStatus = 'Completed';
        booking.paymentId = razorpay_payment_id;
        await booking.save();

        // WHATSAPP CONFIRMATION (Twilio)
        const sid = process.env.TWILIO_ACCOUNT_SID;
        const token = process.env.TWILIO_AUTH_TOKEN;
        const from = process.env.TWILIO_PHONE_NUMBER;

        if (sid && token && from && !sid.includes('your_account_sid')) {
          try {
            const client = require('twilio')(sid, token);
            await client.messages.create({
              body: `🎾 ZenCourt: Booking Confirmed! \n\nCourt: ${booking.court?.name}\nTime: ${new Date(booking.slot?.startTime).toLocaleString()}\nID: ${booking._id}\n\nShow your QR ticket at the counter. See you there!`,
              from: `whatsapp:${from}`,
              to: `whatsapp:${booking.user?.phone.startsWith('+') ? booking.user.phone : '+91'+booking.user.phone}`
            });
            console.log('WhatsApp confirmation sent');
          } catch (err) {
            console.error('WhatsApp Error:', err.message);
          }
        }
      }
      return res.status(200).json({ message: "Payment verified successfully" });
    } else {
      return res.status(400).json({ message: "Invalid signature sent!" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, verifyPayment };
