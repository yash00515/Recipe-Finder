 import React, { useState } from 'react'
import axios from 'axios'

const Recipe = () => {
  const [Food, SetFood] = useState(null);
  const [Searching, SetSearching] = useState("");
  const [Loading, Setloading] = useState(false);

  const SearchMeal = () => {
    if (!Searching) {
      alert("Enter the food dish");
      return;
    }

    Setloading(true);

    axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${Searching}`)
      .then(res => {
        SetFood(res.data.meals ? res.data.meals[0] : null);
        Setloading(false);
      })
      .catch(error => {
        console.log(error);
        Setloading(false);
      });
  }

  return (
    <>
      <div className='min-h-screen text-center p-5'>
        <div className='text-2xl text-cyan-400 font-semibold'>Search Food</div>

        <input
          type="text"
          placeholder='Enter food name'
          className='rounded-2xl px-7  py-4'
          onChange={(e) => SetSearching(e.target.value)}
        />
        <br />

        <button
          onClick={SearchMeal}
          className='rounded-2xl bg-teal-600 text-black font-medium cursor-pointer px-6 py-2 mt-3'
        >
          Search
        </button>

        {Loading && <p>Loading please wait...</p>}

        {Food ? (
          <div className='border text-2xl text-center font-medium mt-5 p-4'>
            <p><strong>Name:</strong> {Food.strMeal}</p>
            <p><strong>Category:</strong> {Food.strCategory}</p>
            <p><strong>Country:</strong> {Food.strArea}</p>
            <img src={Food.strMealThumb} alt={Food.strMeal} className="mx-auto mt-3 rounded-xl w-64" />
          </div>
        ) : (
          !Loading && <p className='mt-5'>Not found</p>
        )}
      </div>
    </>
  )
}

export default Recipe
