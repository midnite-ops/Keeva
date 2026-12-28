
import { useState } from "react";
import "react-day-picker/style.css";

import CollabDetails from '@/components/app/collaboration/CollabDetails';
import ReviewRequest from "./collaboration/ReviewRequest";
import { getStorage } from "../../utils/localStorage/initializeStorage";
import type { Products } from "../../types/productTypes";

interface CollaborationProcessProps {
    productId: string
    closeCollab: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CollaborationProcess({
  productId,
  closeCollab
}: CollaborationProcessProps) {

  const findProducts = getStorage<Products>("products").find((product) => product.id === productId)// Assuming you have a function to find the product by ID


  const [step, setStep] = useState(1);

  const [collabDetails, setCollabDetails] = useState({
    title: findProducts!.name,
    description: "",
    deliveryDate: "",
    returnDate: "",
    img: findProducts!.images[0],
    location: 'No. 14 Igweorie Street'
  });

  const handleCollabChange = (name:string, value:string) => {
    setCollabDetails((prev) => ({ ...prev, [name]: value }))
  }
  

  return (
    <div className = 'fixed inset-0 z-500 flex items-center justify-center bg-black/30 backdrop-blur-sm'>
        <div className="w-[90%] max-w-5xl h-[80vh] overflow-y-scroll rounded-2xl bg-white text-black shadow-2xl pt-8 flex flex-col ">
             {step === 1 && (<CollabDetails nextStep={() => setStep(2)} collab={collabDetails} collabChange={handleCollabChange} closeCollab={closeCollab}/>)}
             {step === 2 && (<ReviewRequest previousStep={() => setStep(1)} collab={collabDetails} closeCollab={closeCollab}/>)}
        </div>
       
    </div>
    
  );
}
