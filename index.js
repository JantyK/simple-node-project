function helloWorld() {
  const message = 'Hello, World!';
  console.log(message);
  return message;
}

function add() {
  const numberOne = parseFloat(process.env.NUMBER_ONE);
  const numberTwo = parseFloat(process.env.NUMBER_TWO);
  
  if (isNaN(numberOne) || isNaN(numberTwo)) {
    console.error('Error: NUMBER_ONE and NUMBER_TWO environment variables must be valid numbers');
    process.exit(1);
  }
  
  const result = numberOne + numberTwo;
  console.log(`${numberOne} + ${numberTwo} = ${result}`);
  return result;
}

// Call the hello world function
helloWorld();

// Call the add function
add();