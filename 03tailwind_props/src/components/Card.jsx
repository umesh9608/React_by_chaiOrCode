import React from "react";

const Card = ({username,btnText="visit me"}) => { //ahya pe btnText ka default value diye h ap chaho to simple btnText bhi pass kr skte ho 
  
  // const Card = (props) => {
  //   console.log("props", props);
  //   console.log(props.username);


  return (
    <>
      <div className="max-w-sm bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <img
          className="w-full h-48 object-cover rounded-t-2xl"
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
          alt="Card"
        />
        <div className="p-5">
          <h2 className="text-xl font-bold text-gray-800">Beautiful Nature</h2>
          <p className="mt-2 text-gray-600 text-sm">
            Explore the beauty of nature through stunning landscapes and peaceful
            surroundings.
          </p>
          <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl transition duration-300">
           {btnText}
          </button>
          <h1>{username}</h1> 
        </div>
      </div>
    </>

  );
};

export default Card;
