import express from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import { addAddress, deleteAddress, getAddresses, setDefaultAddress, updateAddress } from "../controllers/app/address.controller";

const router = express.Router();

//address routes here

//GET ADDRESSES OF USER
router.get('/', getAddresses);

//ADD NEW ADDRESS OF USER
router.post('/', addAddress);

//UPDATE ADDRESS OF USER
router.put('/:id', updateAddress);

//SET DEFAULT ADDRESS OF USER
router.patch('/:id/default', setDefaultAddress);

//DELETE AN ADDRESS OF USER
router.delete('/:id', deleteAddress);

export default router;