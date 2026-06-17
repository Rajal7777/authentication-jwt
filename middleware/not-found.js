const NotFound = async (req,res) => {
    res.status(404).json({msg: 'page not found'})
}

module.exports = NotFound;