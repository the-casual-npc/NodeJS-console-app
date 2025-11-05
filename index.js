import chalk from 'chalk';
import { exit } from 'process';
import readline from 'readline';

console.clear();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(chalk.bold.bgWhite.black("Wellcome to my nodeJS app"));

//Main functions
let command = '';
let exitBool = false;

function enterCommand() {
  rl.question("Enter a command (or use 'help') ", (temp) => {
    command = temp.toLocaleLowerCase();
    runCommand();
  });
}

function runCommand() {
  console.clear();
  switch (command) {
    case "help":
      console.log("List of commands:");
      console.log("help - Shows this list");
      console.log("exit - Terminates the program");
      console.log("calculator - Runs the calculator");
      break;
    
    case "exit":
      exit();
  
    case "calculator":
      calculator();
      break;

    default:
      console.log("invalid command");
      break;
  }

  rl.question("Press ENTER to continue", (temp) => {
    console.clear();
    enterCommand();
  });
  
}

//Calculator
let operation = '';

function isValidNumber(value) {
    return !isNaN(value) && typeof Number(value) === 'number' && isFinite(value);
}

function calculatorEnterOperation() {
  rl.question("Choose operation (or use 'help') ", (temp) => {
    operation = temp.toLocaleLowerCase();
    runCalc();
  });
}

function calculator() {
  console.clear();
  calculatorEnterOperation();
}

function runCalc() {
  console.clear();
  switch (operation) {
    case "help":
      console.log("List of operations:");
      console.log("exit - Exits the calculator");
      console.log("add - Adds two numbers");
      console.log("subtract - Subtracts two numbers");
      console.log("multiply - Multiplies two numbers");
      console.log("divide - Divides two numbers");
      break;
    
    case "exit":
      enterCommand();
      break;

    case "add":
      calculatorAdd();
      break;

    default:
      console.log("invalid operation");
      break;
  }

  rl.question("Press ENTER to continue", (temp) => {
    console.clear();
    calculatorEnterOperation();
  });

}

function calculatorAdd() {
  rl.question("Enter first number: ", (num1) => {
    if (isValidNumber(num1)) {
        rl.question("Enter second number: ", (num2) => {
            if (isValidNumber(num2)) {
              console.log("Result: " + (Number(num1) + Number(num2)));
              return;
            } else {
              
            }
        });
    } else {

    }
  });
}

//Start
enterCommand();