import React from "react";
import UsersByAdmin from "./pages/UsersByAdmin";

const admins = [
  { id: "Alice", name: "Alice Johnson" },
  { id: "rebecca", name: "Rebecca Smith" },
  { id: "charles", name: "Charles Brown" },
  { id: "david", name: "David Wilson" },
];

const usersByAdmin = {
  Alice: [
    { id: 1, name: "Ravi Mishra", email: "mishraravi123@gmail.com" },
    { id: 2, name: "Alice Rose", email: "dumosy@mailinator.com" },
    { id: 3, name: "Aileen Kirkland", email: "lelib@mailinator.com" },
    { id: 4, name: "Shankar Singh", email: "shankar123@gmail.com" },
    { id: 5, name: "Mohan Rase", email: "mohan@mailinator.com" },
    { id: 6, name: "Aryan Kumar", email: "aryankumar123@gmail.com" },
    { id: 7, name: "Aileen Kirkland", email: "lelib@mailinator.com" },
    { id: 8, name: "Sonal Mishra", email: "sonal@gmail.com"},
    { id: 13, name: "Vikram Patel", email: "vikram@gmail.com"},
    { id: 14, name: "Nina Gupta", email: "ninagupta@gmail.com"},
    { id: 15, name: "Rohan Mehta", email: "rohanmehta@gmail.com"},
    { id: 16, name: "Priya Sharma", email: "priyasharma@gmail.com"},
    { id: 9, name: "Karan Johar", email: "karanjohar@gmail.com"},
    { id: 10, name: "Anjali Verma", email: "anjaliverma@gmail.com"},
    { id: 11, name: "Vivek Oberoi", email: "vivekoberoi@gmail.com"},
    { id: 12, name: "Siddharth Malhotra", email: "siddharthmalhotra@gmail.com"},
    { id: 21, name: "Deepika Padukone", email: "deepikapadukone@gmail.com"},
    { id: 22, name: "Ranveer Singh", email: "ranveersingh@gmail.com"},
    { id: 23, name: "Alia Bhatt", email: "aliabhatt@gmail.com"},
    { id: 24, name: "Shah Rukh Khan", email: "shahrukhkhan@gmail.com"},
    { id: 25, name: "Salman Khan", email: "salmankhan@email.com"},
    {id: 26, name: "Amir Khan", email:"amirkhan@email.com"},
    {id: 27, name: "Katrina Kaif", email:"katrinakaif@gmail.com"},
    {id: 28, name: "Hrithik Roshan", email:"hrithikroshan@gmail.com"},
    {id: 29, name: "Ajay Devgn", email:"ajaydevgan@gmail.com"},
    {id: 30, name: "Tiger Shroff", email:"tigershroff@gmail.com"},
  ],
  rebecca: [{ id: 31, name: "Anita Roy", email: "anita@mailinator.com" }],
  charles: [
    { id: 32, name: "John Doe", email: "jondoe@gmail.com" },
    { id: 33, name: "Jane Smith", email: "janesmith@email.com" },
    { id: 34, name: "Mike Johnson", email: "mikejohnson@email.com" },
  ],
};



const MainContent = () => {

  

  return (
    <>
      <div className="bg-gray-800 w-300 h-full rounded-2xl border-b-blue-950 p-3 m-5">
        <div className="p-4 lg:p-6">
          <UsersByAdmin admins={admins} usersByAdmin={usersByAdmin} />
        </div>
      </div>
    </>
  );
};

export default MainContent;
