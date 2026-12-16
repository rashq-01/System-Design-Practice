const express = require('express');


const router = express.Router();

const {createUser , getUser , deleteUser} = require('../services/userServices');

router.post('/' , async(req,res)=>{
    try{
        const {name , email} = req.body;

        if(!name || !email){
            return res.status(400).json({
                message : 'Name and email required'
            });
        }

        const user = await createUser(name , email);

        res.status(201).json(user);

    }
    catch(err){
        res.status(500).json({error : err.message});
    }
});


router.get('/:userId' , async (req,res)=>{
    try{
        const user = await getUser(req.params.userId);

        if(!user){
            return res.status(404).json({
                message : 'User not found'
            });
        }
        res.json(user);
    }catch(err){
        res.status(500).json({error : err.message});
    }
})

router.delete('/:userId' , async (req,res)=>{
    try{
        const deleted = await deleteUser(req.params.userId);

        if(!deleted){
            return res.status(404).json({
                message : 'User not found'
            });
        }
        res.json({message : 'User deleted'});
    }catch(err){
        res.status(500).json({error : err.message});
    }
})

module.exports = router;

