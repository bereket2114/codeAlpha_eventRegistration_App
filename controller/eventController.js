const eventSchema = require('../model/eventSchema')
const organizerSchema = require('../model/organizerSchema')
const axios = require("axios") 
const configs =  require ('../middleware/chapaHeader.js')

module.exports = {
    getFeed : async (req,res) => {
        try{
            User = req.user
            const events = await organizerSchema.find().sort({createdAt: 'desc'}).lean()
            return res.render('feedPage', {events, User})
        } catch (err){
            console.log(err)
            return res.status(404).send('Page Not Found')
        }
    }, 

    myEvent: async (req,res) => {
        try{
        // Find all events registered by the user, populate the event details, and sort them by creation date in descending order
            const userId = req.user.id
            const myEvent = await eventSchema.find({userId: userId}).populate("eventId").sort({createdAt: "desc"}).lean()

            return res.render('myEvent',{ myEvent })

        } catch (err){
            console.log(err)
            return res.status(404).send("Page not found")
        }
    },

    getDetail: async (req, res) => {
        try{
            const Event_id = req.params.id
            const user = req.user
            const details = await organizerSchema.findById(Event_id).lean()
            
            return res.render('detail', { details, user })

        } catch(err){
            console.log(err)
            return res.status(404).send("Page Not Found")
        }
    },

    cancelEvent: async (req,res) =>{
        try{
            const id = req.params.id
            const cancelRegistration = await eventSchema.findByIdAndDelete(id)

        // Increment capacity by 1 by using the delete record eventId
            const updatedDoc = await organizerSchema.findByIdAndUpdate( cancelRegistration.eventId ,
                { $inc: { Capacity: 1 } },
                { new: true } 
            );

            if(!cancelRegistration){
                return res.status(404).send("Registration not found")
            } 

            if (cancelRegistration.userId.toString() !== req.user._id.toString()) {
                return res.status(403).send("You are not allowed to cancel this registration");
            }   

            if(!updatedDoc){
                return res.status(404).send("Event not found")
            }

            return res.redirect('/events/history')

        } catch (err){
            console.log(err)
            return res.status(500).send("Server error")
        }
    },

    // Initial payment endpoint (validates & redirects to Chapa without saving to DB yet)
    eventRegistration: async (req, res) => {
        try {
            const { fullName, email, phone, amount, eventId } = req.body;
    
            // Check if the user has already registered for this event
            const alreadyRegistered = await eventSchema.findOne({
                userId: req.user.id,
                eventId: eventId
            });
    
            if (alreadyRegistered) {
                req.flash('errors', {
                    msg: 'You have already registered for this event.'
                });
                return res.redirect('/detail/' + eventId);
            }
    
            // Find the event and verify capacity
            const event = await organizerSchema.findById(eventId);
            if (!event) {
                return res.status(404).send("Event not found");
            }
    
            if (event.Capacity <= 0) {
                return res.status(400).send("This event is full");
            }
    
            // Chapa callback & return URLs (matches port 2121 locally, or BASE_URL in production)
            const protocol = (req.headers['x-forwarded-proto'] || req.protocol).split(',')[0];
            const host = req.headers['x-forwarded-host'] || req.get('host');
            const BASE_URL = (process.env.BASE_URL || `${protocol}://${host}`).replace(/\/$/, '');
            const CALLBACK_URL = `${BASE_URL}/api/verify-payment/`;
            const RETURN_URL = `${BASE_URL}/api/payment-success`;
    
            // Unique transaction reference
            const TEXT_REF = `tx-event-${Date.now()}-${req.user.id.slice(-4)}`;
    
            // Format fields cleanly for Chapa
            const cleanAmount = String(event.amount || amount).replace(/[^\d.]/g, '');
            const normalizedPhone = phone.trim().replace(/^\+?251/, '0');
            const nameParts = fullName.trim().split(/\s+/);
            const firstName = nameParts[0];
            const lastName = nameParts.slice(1).join(' ') || firstName;
    
            // Build plain payload for Chapa (not saved to MongoDB yet)
            const chapaPayload = {
                amount: cleanAmount,
                currency: "ETB",
                email: email,
                first_name: firstName,
                last_name: lastName,
                phone_number: normalizedPhone,
                tx_ref: TEXT_REF,
                callback_url: CALLBACK_URL + TEXT_REF,
                return_url: `${RETURN_URL}?tx_ref=${TEXT_REF}`
            };
    
            // Initialize payment with Chapa
            const response = await axios.post(process.env.CHAPA_URL, chapaPayload, configs);
            const checkoutUrl = response.data?.data?.checkout_url;
    
            if (!checkoutUrl) {
                return res.redirect('/payment-failed');
            }
    
            // Temporarily hold registration details in session until Chapa verifies payment
            if (!req.session.pendingRegistrations) {
                req.session.pendingRegistrations = {};
            }
    
            req.session.pendingRegistrations[TEXT_REF] = {
                fullName,
                email,
                phone: normalizedPhone,
                amount: cleanAmount,
                eventId,
                userId: req.user.id
            };
    
            return req.session.save(() => {
                res.redirect(checkoutUrl);
            });
    
        } catch (err) {
            console.error("Payment initiation error:", err.response?.data || err.message);
            return res.status(500).send("Payment failed to initialize.");
        }
    },  
        
    // Verification callback endpoint (keep so your route doesn't break)
    verifyTransaction: async (req, res) => {
        try {
            await axios.get(
                `https://api.chapa.co/v1/transaction/verify/${req.params.id}`,
                configs
            );
            console.log("Payment was successfully verified");
            return res.status(200).json({ message: "Payment verified" });
        } catch (err) {
            console.log("Payment can't be verified", err.response?.data || err.message);
            return res.status(400).json({ message: "Payment verification failed" });
        }
    },
    
    // Return URL handler: verify with Chapa -> decrement Capacity -> save to DB -> render receipt
    getSuccessfulMessage: async (req, res) => {
        try {
            // Check for both tx_ref and Chapa's default trx_ref parameter
            const tx_ref = req.query.tx_ref || req.query.trx_ref;
    
            if (!tx_ref) {
                return res.status(400).send("Transaction reference missing.");
            }

          // 1. Verify transaction with Chapa using the exact same configs object
            const response = await axios.get(
                `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
                configs
            );
    
            const receiptData = response.data?.data;
            const isPaid =
                response.data?.status === "success" &&
                receiptData?.status === "success";
    
            if (!isPaid) {
                req.flash('errors', {
                    msg: 'Payment was not completed. Your registration was not saved.'
                });
                return res.redirect('/');
            }
    
            // 2. Only save to DB and decrement Capacity if this tx_ref hasn't been processed yet
            //    (prevents duplicate entries or double seat deduction if the user refreshes the receipt)
            const existingRegistration = await eventSchema.findOne({ tx_ref });
    
            if (!existingRegistration) {
                const pending = req.session.pendingRegistrations?.[tx_ref];
    
                if (!pending) {
                    return res.status(400).send("Pending registration session expired.");
                }
    
                // Decrement Capacity by 1
                const updatedEvent = await organizerSchema.findOneAndUpdate(
                    { _id: pending.eventId, Capacity: { $gt: 0 } },
                    { $inc: { Capacity: -1 } },
                    { new: true }
                );
    
                if (!updatedEvent) {
                    return res.status(404).send("Event not found or already full.");
                }
    
                // Save confirmed registration into MongoDB
                await eventSchema.create({
                    fullName: pending.fullName,
                    email: pending.email,
                    phone: pending.phone,
                    amount: pending.amount,
                    eventId: pending.eventId,
                    userId: pending.userId,
                    tx_ref: tx_ref,
                    status: 'success'
                });
    
                // Clean up temporary session data
                delete req.session.pendingRegistrations[tx_ref];
            }
    
            // 3. Render your existing receipt page
            return res.render("success", { receipt: receiptData });
    
        } catch (err) {
            console.error("Error fetching receipt:", err.response?.data || err.message);
            return res.status(500).send("Failed to retrieve payment receipt.");
        }
    }
    
    
}