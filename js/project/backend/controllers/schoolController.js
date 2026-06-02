const School = require('../models/schoolmodel')


// post data
// puthye data kittan createSchool
const createSchool = async (req, res) => {
console.log("hello");
    // datas body name, description, title
    const { title, description , name } = req.body

    try {
        // datas enter chyth store aavn
        // schoolilum newdatail store chyum
        const newData = await new School({
            title,
            description,

            // user login aavumbo userinte datameans name varan
            // name:req.user.name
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
        // get chyan alrdy build chythen id edknm
        // so create id
        const { id } = req.params
        console.log(id);

        // id bodyil true aaneghil
        // req.bodyil new data update aavn
        const updatepost = await School.findByIdAndUpdate(id, req.body, { new: true })

        // id true alleghil
        if (!updatepost) {
            res.status(404).json({ msg: "Client error" })
        }

        // true aaneghil
        res.status(200).json({ msg: "created successfully", updatedata: updatepost })
    }

    // server error
    catch (error) {
        res.status(500).json({ msg: "server error" })
    }

}


// delete
// const Deletepost = async (req, res) => {


//     try {
//         const { id } = req.params
//         console.log(id);
//         const deletepost = await School.findByIdAndDelete(id)

//         if (!deletepost) {
//             res.status(404).json({ msg: "client error" })
//         }
//         res.status(200).json({ msg: "deleted successfully" })
//     } catch (error) {
//         res.status(500).json({ msg: "server error" })
//     }
// }


// delete
const Deleteposts = async (req, res) => {

    try {
        // get chyan alrdy build chythen id edknm
        // so create id
        const { id } = req.params
        console.log(id);

        const deletepost = await School.findByIdAndDelete(id)

        // id true alleghil
        if (!deletepost) {
            res.status(404).json({ msg: "Client error" })
        }

        // true aaneghil
        res.status(200).json({ msg: "created successfully", deletedata: deletepost })
    }

    // server error
    catch (error) {
        res.status(500).json({ msg: "server error" })
    }

}

module.exports = { createSchool, getposts, updateposts , Deleteposts}


