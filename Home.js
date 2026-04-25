import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserList from './UserList'

function App() {
  console.log(findTripletsWithSumZero([-1, 0, 1, 2, -1, -4]))
  return (
  <div>
  </div>
  );
}
 

function findTripletsWithSumZero(array:any) {
  const finalArray = []
    for (let i = 0; i < array.length; i++) {
      for (let j = i+1; j < array.length; j++) {
        for (let k = j+1; k < array.length; k++) {
          if (array[i] + array[j] + array[k] === 0) {
            const triplet = [array[i], array[j], array[k]].sort((a, b) => a - b)
            let exists = false
            finalArray.forEach(element => {
              if (JSON.stringify(element) === JSON.stringify(triplet)) {
                exists = true
              }
            });
            if (!exists) {
              finalArray.push(triplet)
            }
          }          
        }
      }
    }
    return finalArray
}


//console.log(findTripletsWithSumZero([-1, 0, 1, 2, -1, -4]))

//Given an array of integers, find all unique triplets in the array that sum up to zero. The solution must not contain duplicate triplets. for eg: [-1, 0, 1, 2, -1, -4] // Output: [[-1, -1, 2], [-1, 0, 1]]


export default App
