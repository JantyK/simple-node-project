function add() {
  const numberOne = parseFloat(process.env.NUMBER_ONE);
  const numberTwo = parseFloat(process.env.NUMBER_TWO);
  const numberThree = parseFloat(process.env.NUMBER_THREE);
  
  if (isNaN(numberOne) || isNaN(numberTwo) || isNaN(numberThree)) {
    console.error('Error: NUMBER_ONE, NUMBER_TWO, and NUMBER_THREE environment variables must be valid numbers');
    process.exit(1);
  }
  
  const result = numberOne + numberTwo + numberThree;
  console.log(`${numberOne} + ${numberTwo} + ${numberThree} = ${result}`);
  return result;
}

add();