import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { addAddress, deleteAddress, getAddresses, setDefaultAddress, updateAddress } from "../controllers/app/address.controller.js";

const router = express.Router();

//address routes here

//GET ADDRESSES OF USER
router.get('/', getAddresses);

//ADD NEW ADDRESS OF USER
router.post('/', addAddress);

//UPDATE ADDRESS OF USER
router.put('/:addressId', updateAddress);

//SET DEFAULT ADDRESS OF USER
router.patch('/:id/default', setDefaultAddress);

//DELETE AN ADDRESS OF USER
router.delete('/:addressId', deleteAddress);

export default router;