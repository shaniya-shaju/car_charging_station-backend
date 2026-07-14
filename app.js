const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")

const app =express()
app.use(cors())   
app.use(express.json())


mongoose.connect("mongodb://shaniya:Secure123@ac-4wfxdro-shard-00-00.g3vrd2v.mongodb.net:27017,ac-4wfxdro-shard-00-01.g3vrd2v.mongodb.net:27017,ac-4wfxdro-shard-00-02.g3vrd2v.mongodb.net:27017/cardb?ssl=true&replicaSet=atlas-3b00x8-shard-0&authSource=admin&appName=Cluster0").then(
    () =>{
        console.log("mongodb connected")
    }
).catch((error) => {
    console.log(error)

})

const Car=mongoose.model("Cars",new mongoose.Schema(
    {
        booking_id: String,
        owner_name: String,
        email: String,
        charging_date: String,
        phone: String,
        vehicle_registration_number: String,
        vehicle_brand: String,
        vehicle_model: String,
        battery_capacity: String,
        connector_type: String,
        time_slot: String,
        estimated_units: String,
        charging_bay_number: String


    }
))



app.get("/view-car",async(request,response) =>{
    const cars=await Car.find()
    response.json(cars)
})

app.post("/add-car",async(request,response) => {
    await  Car.create(request.body)
    response.json({"Status":"Sucess"})

})
app.listen(3001, () =>{
    console.log("server started")
})