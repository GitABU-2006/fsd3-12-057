import React from 'react'

const MyButton = () => {

    const handleClick = () => {
        let click = 0;
        
        // alert("Button Clicked");
        click++ ; 
        console.log(`Button clicked ${click} times`);
    }
  return (
    <div>
      <p>Click on the button</p>
      <h2>Button clicked {click} times</h2>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default MyButton