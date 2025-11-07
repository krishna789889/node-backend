const mongoose = require('mongoose');
const schema = mongoose.Schema;

const emailserviceScheme =({
    template_id: { type:schema.Types.ObjectId, ref:'email-template'},
    send_to : { type : String, enum:["all" , "multiple"]},
    user : [
       { type:schema.Types.ObjectId, ref:'user'}
    ],
    added_at: { type: Date, default: new Date() },
    updated_at: { type: Date, default: new Date() }
})

module.exports = CMS = mongoose.model('email-service', emailserviceScheme);