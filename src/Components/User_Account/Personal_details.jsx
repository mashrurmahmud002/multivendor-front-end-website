import DefaultAddress from "./Default_Address";
import Details from "./Details";
import PaymentMethod from "./PaymentDetails";
import Preferences from "./PreferencePage";
import Security from "./SecurityPage";

const user = {
  initials: "AM",
  name: "Alex Morgan",
  since: "August 2024",
};

const details = [
  { label: "Full Name", value: "Alex Morgan" },
  { label: "Email Address", value: "alex.morgan@example.com" },
  { label: "Phone Number", value: "+1 202 555 0184" },
  { label: "Date of Birth", value: "14 September 1992" },
];

export default function PersonalDetails() {
  return (
   <>
    <section>
      <div className="w-full flex gap-2 my-2">
      <div className="w-[50%]">
        <Details/>
      </div>
      <div className="w-[50%] flex flex-col">
        <DefaultAddress/>
        <PaymentMethod/>


      </div>
      </div>
      <div className="w-full flex gap-2 my-2">

        <div className="w-[50%] ">
         <Preferences/>
        </div>
        <div className="w-[50%] ">
          <Security/>

        </div>
         
      </div>
    </section>
      
   </>
  );
}