const ContactSchema = require('./../models/ContactSchema')

const contactDetails = async(req, res) => {
    try{
        const {name, email, subject, message} = req.body

        if(!name || !email || !subject || !message) {
            return res.status(400).json({msg: 'All fields are required'})
        }

        const data = new ContactSchema({
            name,
            email,
            subject,
            message
        })      

        const Contact = await data.save()
        res.status(200).json({ msg: 'Form Submitted Successfully', Contact})
    }
    catch(error) {
        res.status(500).json({msg: 'Error in submitting form'})
    }
}

module.exports = {contactDetails}