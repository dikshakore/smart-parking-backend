const Slot = require('../models/Slot')

// Creating a slot  -> POST 
exports.createSlot = async (req,res)=>{
    try{
        const{slotNumber,floor,slotType} = req.body
        const existingSlot = await Slot.findOne({slotNumber:slotNumber})
        if(existingSlot){
            return res.status(400).json({
                success:false,
                message:'Slot already exists !!'
            })
        }
        const slot = await Slot.create({slotNumber,floor,slotType })
        return res.status(201).json({
            success:true,
            message:'Slot created successfully !!'
   })

   }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}




// GET ALL SLOTS
exports.getSlots = async (req, res) => {

    try {

        const slots = await Slot.find()
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            data: slots
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message
        });
    }
};


// GET AVAILABLE SLOTS
exports.availableSlots = async (req, res) => {

    try {

        const { slotType } = req.query;

        const slots = await Slot.find({

            slotType,

            status: 'AVAILABLE'
        }).sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            data: slots
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message
        });
    }
};



// Update slots
exports.updateSlotStatus = async(req,res)=>{
     try{

        const{status} = req.body
        const { id } = req.params
        const slot = await Slot.findByIdAndUpdate(
            id,
            { status},
            { new:true}
        )
        return res.status(200).json({
            success:true,
            message:'Slot updated !!',
            data:slot
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}




exports.deleteSlot = async (req, res) => {

  try {

    const slot = await Slot.findById(req.params.id);

    if (!slot) {

      return res.status(404).json({
        success: false,
        message: "Slot not found"
      });
    }

    if (slot.status === "OCCUPIED") {

      return res.status(400).json({
        success: false,
        message: "Cannot delete occupied slot"
      });
    }

    await Slot.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Slot deleted successfully"
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};