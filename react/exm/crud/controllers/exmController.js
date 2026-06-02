const School = require('../models/exmschema')

// post data
const createSchool = async (req, res) => {
console.log("hello");
  
    const { title, description , name } = req.body

    try {

        const newData = await new School({
            title,
            description,
            name
        })
        await newData.save()

        res.status(200).json({ msg: "created successfully", data: newData })

    } catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}


// get data
const getposts = async (req, res) => {

    try {
        const Posts = await School.find().sort({ createdAt: -1 })
        console.log(Posts);
        
        res.status(200).json({ msg: "All posts", data: Posts })
    }
    catch (error) {
        res.status(500).json({ msg: "server error" })
    }
}


// updatedata
const updateposts = async (req, res) => {

    try {
    
        const { id } = req.params
        console.log(id);

        const updatepost = await School.findByIdAndUpdate(id, req.body, { new: true })

        if (!updatepost) {
            res.status(404).json({ msg: "Client error" })
        }

        res.status(200).json({ msg: "created successfully", updatedata: updatepost })
    }

    catch (error) {
        res.status(500).json({ msg: "server error" })
    }

}


// delete
const Deleteposts = async (req, res) => {

    try {
      
        const { id } = req.params
        console.log(id);

        const deletepost = await School.findByIdAndDelete(id)

       
        if (!deletepost) {
            res.status(404).json({ msg: "Client error" })
        }

        res.status(200).json({ msg: "created successfully", deletedata: deletepost })
    }

   
    catch (error) {
        res.status(500).json({ msg: "server error" })
    }

}

module.exports = { createSchool, getposts, updateposts , Deleteposts}


