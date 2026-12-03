const express = require('express')
const auth=require('../middlewares/authentication')
const accessroles=require('../middlewares/authorization')
const {createproducts,bulkproducts,
    fetchallproducts,fetchproduct,
    updateproducts,deleteproduct}=require('../controllers/productcontrollers')
let router=express.Router()
router.post('/products',auth,accessroles("seller","admin"),createproducts)
router.post('/bulkproducts',auth,accessroles("seller","admin"),bulkproducts)
router.get('/products',auth,fetchallproducts)//buyer
router.get('/product',auth,fetchproduct)//buyer
router.delete('/product/:id',auth,accessroles("seller","admin"),deleteproduct)
router.patch('/product/:id',auth,accessroles("seller","admin"),updateproducts)
module.exports=router