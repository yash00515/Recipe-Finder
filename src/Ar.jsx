
import React, { useState } from "react";
import axios from 'axios'

const Recipe = () => {
  const [meal, setMeal] = useState();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const searchMeal = () =>
  {
    if(!search)
    {
        alert ("Enter the meal name!")
        return;
    }

    setLoading(true)

    axios
    .get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
    .then(res=>{
        setMeal(res.data? res.data.meals[0] : null)
        setLoading(false)
    })
    .catch(err=>{
        console.log(err)
         setLoading(false)
    })

  }

  return (
    <>
      <div className="max-w-xl mx-auto text-center p-6">
        <h2 className="text-3xl font-bold mb-4">Search Recipe</h2>

        <input
            type="text"
            placeholder="Enter Meal Name..."
            className="border rounded-xl px-4 py-2 mb-3"
            onChange={(e)=>{setSearch(e.target.value)}}
             />

             <br />

             <button onClick={searchMeal} className="bg-emerald-500 text-white px-5 py-2 rounded-2xl cursor-pointer
              hover:bg-black hover:text-white">Search</button>

              {
                loading && <p className="mt-6 text-2xl">Loading...</p>
              }

            {/* Conditional Rendering */}
              {
                meal ?
                (
                    <div className="mt-6 bg-white p-4 border">
                        <p><b>Name :</b>{meal.strMeal}</p>
                        <p><b>Category :</b>{meal.strCategory}</p>
                        <p><b>Country of Origin :</b>{meal.strArea}</p>

                        <p><b>Instructions: </b>{meal.strInstructions}</p>
                        <img src={`${meal.strMealThumb}`} alt="" />
                    </div>
                ) :
                (
                   <p className="mt-6">No Meal Found...</p>
                )
              }
      </div>
    </>
  );
};

export default Recipe;