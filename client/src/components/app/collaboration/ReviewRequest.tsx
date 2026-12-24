import { Check } from "lucide-react";
import { formatDate, formatDateFromString } from "../../../utils/formatDate";

interface ReviewRequestProps {
  previousStep: () => void;
  closeCollab: React.Dispatch<React.SetStateAction<boolean>>;
  collab: {
    title: string;
    description: string;
    deliveryDate: string;
    returnDate: string;
    img: string;
    location:string
  };
}

const ReviewRequest = ({ previousStep, closeCollab, collab }: ReviewRequestProps) => {
  return (
    <div className="mx-auto p-4 ">
      <header className="flex items-center flex-col gap-5">
        <div className="bg-successText/50 size-12 rounded-xl flex items-center justify-center text-white">
          <Check />
        </div>
        <h1 className="font-extralight text-4xl">Review Request</h1>
        <p className=" text-center leading-8">
          Here’s what Studio No. 8 would receive. Nothing has been sent yet.
        </p>
      </header>

      <div className="bg-successText/20 mt-10 rounded-xl py-4 px-6 flex flex-col gap-5">
        <div className="flex items-center">
          <h3 className="text-sm flex-1">Product</h3>
          <p className="font-semibold flex-1 text-start">{collab.title}</p>
        </div>

        <div className="flex items-center">
          <h3 className="text-sm flex-1">Delivery Date</h3>
          <p className="font-semibold flex-1 text-start">{formatDateFromString(collab.deliveryDate)}</p>
        </div>

        <div className="flex items-center">
          <h3 className="text-sm flex-1">Return Date</h3>
          <p className="font-semibold flex-1 text-start">{formatDateFromString(collab.returnDate)}</p>
        </div>
        <div className="flex items-center">
          <h3 className="text-sm flex-1">Pickup location</h3>
          <p className="font-semibold flex-1 text-start">{collab.location}</p>
        </div>
      </div>

      <div className="flex items-center gap-5 justify-center mt-10">
        <button
          className="py-2 px-4 hover:bg-gray-200 text-sm font-semibold rounded-lg"
          onClick={previousStep}
        >
          Edit Request
        </button>
        <button className="py-2 px-4 bg-successText text-white text-sm font-semibold rounded-lg" onClick={() => closeCollab(false)}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ReviewRequest;
