import eventController from "../models/events.js";
 
//Array de funciones
const eventControllers = {};
 
//SELECT
eventControllers.getEvents = async (req, res) => {
    try
    {
        //Solcitar en que pagina estamos
        // y cuantos eventos queremos por pagina
        const page = parseInt(req.body.page) || 1;
        const limit = parseInt(req.body.limit) || 20;
        const skip = (page - 1)*limit;
 
        const total = await eventController.countDocuments();
 
        const events = await eventController.find().skip(skip).limit(limit)
 
        return res.status(200).json({events})
    }
    catch(error)
    {
        console.log("Error en eventos " + error);
        return res.status(500).json({message: "Error en eventos"});
    }
}
 
// POST
eventControllers.insertEvent = async (req, res ) =>
{
    try
    {
        const {customerName, cantPieces, eventDate} = req.body;
 
        const newEvent = new eventController({
            customerName,
            cantPieces,
            eventDate
        });
 
        await newEvent.save();
        return res.status(200).json({message: "Evento creado"});
    }
    catch(error)
    {
        console.log("Error en eventos " + error);
        return res.status(500).json({message: "Error en eventos"});
    }    
}
 
//DELETE
eventControllers.deleteEvent = async (req, res) =>
{
    try
    {
        const event = await eventController.findByIdAndDelete(req.params.id);
        if(!event)
        {
            return res.status(404).json({message: "Evento no encontrado"});
        }
        return res.status(200).json({message: "Evento eliminado"});
    }
    catch(error)
    {
        console.log("Error en eventos " + error);
        return res.status(500).json({message: "Error en eventos"});
    }
}
 
//PUT
eventControllers.updateEvent = async (req, res) =>
{
    try
    {
        const {customerName, cantPieces, eventDate} = req.body;
        await eventController.findByIdAndUpdate
        (req.params.id,
            {customerName, cantPieces, eventDate},
            {new: true});
        return res.status(200).json({message: "Evento actualizado"});
    }
    catch(error)
    {
        console.log("Error en eventos " + error);
        return res.status(500).json({message: "Error en eventos"});
    }
}
 
export default eventControllers;