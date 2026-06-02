
// 22
const Data = require('../Model/NimyaModel')


// post
// 23
const createpost = async (req, res) => {

    console.log("data get");

    // 24
    const { name, address, number } = req.body

    // 25
    try {

        // 26
        const newData = await new Data({
            name,
            address,
            number
        })

        // 27
        await newData.save()

        // 28
        res.status(201).json({ msg: "post created successfully", data: newData })

    } catch (err) {

        // 29
        res.status(501).json({ msg: "server error" })
    }
}


// get
// 40
const getposts = async (req, res) => {

    // 41
    try {
        const gets = await Data.find().sort({ createdAt: -1 })

        res.status(201).json({ msg: "all posts", data: gets })
    }
    catch (err) {

        res.status(501).json({ msg: "server error" })
    }
}


// update
// 44
const updatepost = async (req, res) => {
    try {

        // 46
        const { id } = req.params
        // 47
        const updatepost = await Data.findByIdAndUpdate(id, req.body, { new: true })

        // 48
        if (!updatepost) {
            res.status(404).json({ msg: "post not get" })
        }

        // 49
        res.status(201).json({ msg: "post updated successfully", updatedata: updatepost })
    }

    catch (err) {
        res.status(501).json({ msg: "server error" })
    }
}

// dlt
// 51
const Deletepost = async (req, res) => {

    console.log("deleted");
    
    // 53
    try {

        // 54
        const { id } = req.params
        const deletepost = await Data.findByIdAndDelete(id)
// 55
        if (!deletepost) {
            res.status(404).json({ msg: "not found posts" })
        }

        // 56
        res.status(200).json({ msg: "deleted successfully" })
    } 
    
    // 57
    catch (err) {
        res.status(500).json({ msg: "server error" })
    }
}


// 30 42 45 52
module.exports = { createpost, getposts, updatepost, Deletepost }