import chalk from 'chalk';
import { exit } from 'process';
import readline from 'readline';
import fs, { write } from 'fs';

console.clear();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

//Main functions
let time = 0;
let stopWatchInterval;
async function stopWatch(argument) {
    if (argument === "start") {
        time = 0;
        stopWatchInterval = setInterval(() => {
            time++;
        }, 1000);
    } else if (argument === "stop") {
        clearInterval(stopWatchInterval);
        return time;
    }
}

function question(query) {
  return new Promise((resolve) => {
    rl.question(query + "\n", resolve);
  });
}

async function runCommand() {
    console.clear();
    const command = await question("Enter a " + chalk.yellow("command") + chalk.grey(" (or use 'help')"));
    writeLog(chalk.yellow("Command entered: ") + chalk.magenta(command));

    console.clear();
    switch (command) {
        case "help":
            writeLog(chalk.blue("Help list shown"));
            console.log(chalk.gray("List of commands:"));
            console.log();
            console.log(chalk.blue("help") + chalk.white(" - Shows this list"));
            console.log(chalk.red("exit") + chalk.white(" - Terminates the program"));
            console.log(chalk.yellow("calculator") + chalk.white(" - Runs the calculator"));
            console.log(chalk.yellow("log") + chalk.white(" - History of used commands"));
            console.log(chalk.yellow("wordle") + chalk.white(" - Play a game of Wordle"));
            console.log(chalk.yellow("rps") + chalk.white(" - Play a game of Rock Paper Scissors"));
            console.log(chalk.yellow("countdown") + chalk.white(" - Run a countdown"));
            console.log(chalk.yellow("dice") + chalk.white(" - Roll a dice"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;

        case "exit":
            writeLog(chalk.red("App exited"));
            exit();

        case "calculator":
            writeLog(chalk.green("Calculator started"));
            await calcLoop();
            break;

        case "log":
            writeLog(chalk.green("Log viewer started"));
            await logLoop();
            break;

        case "wordle":
            writeLog(chalk.green("Wordle started"));
            await wordleLoop();
            break;

        case "rps":
            writeLog(chalk.green("Rock paper scissors started"));
            await rpsLoop();
            break;

        case "countdown":
            writeLog(chalk.green("Timer started"));
            await timerloop();
            break;

        case "dice":
            writeLog(chalk.green("Dice roller started"));
            await diceLoop();
            break;

        default:
            console.log(chalk.red("Invalid command!"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }
}

//Calculator
async function calcLoop() {
    let calcRun = true;
    while (calcRun) {
        if(await calculator() === "exit") {
            calcRun = false;
        }
    }
}

async function calculator() {
    console.clear();
    const operation = await question("Enter opeation " + chalk.gray("('help' for list of operations)"));
    writeLog("Calculator " + chalk.yellow("operation entered: ") + chalk.magenta(operation));
    console.clear();
    switch (operation) {
        case "help":
            writeLog(chalk.blue("Calculator help list shown"));
            console.log(chalk.gray("List of operations:"));
            console.log();
            console.log(chalk.blue("help") + chalk.white(" - Shows this list"));
            console.log(chalk.red("exit") + chalk.white(" - Exits the calculator"));
            console.log(chalk.yellow("add") + chalk.white(" - Adds two numbers"));
            console.log(chalk.yellow("subtract") + chalk.white(" - Subtracts two numbers"));
            console.log(chalk.yellow("multiply") + chalk.white(" - Multiplies two numbers"));
            console.log(chalk.yellow("divide") + chalk.white(" - Divides two numbers"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;

        case "exit":
            writeLog(chalk.red("Calculator exited"));
            return "exit";

        case "add":
            writeLog(chalk.magenta("Addition operation selected"));
            await calcAdd();
            break;

        case "subtract":
            writeLog(chalk.magenta("Subtraction operation selected"));
            await calcSub();
            break;

        case "multiply":
            writeLog(chalk.magenta("Multiplication operation selected"));
            await calcMul();
            break;

        case "divide":
            writeLog(chalk.magenta("Division operation selected"));
            await calcDiv();
            break;

        default:
            console.log("invalid operation");
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }

}

async function calcAdd() {
    const num1 = Number(await question("Enter " + chalk.green("first") + " number"));
    writeLog("First number entered: " + chalk.magenta(num1));
    if (isNaN(num1)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    const num2 = Number(await question("Enter " + chalk.green("second") + " number"));
    writeLog("Second number entered: " + chalk.magenta(num2));
    if (isNaN(num2)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    console.log("Result: " + chalk.green(num1 + num2));
    console.log();
    await question(chalk.gray("Press ENTER to continue"));
}

async function calcSub() {
    const num1 = Number(await question("Enter " + chalk.green("first") + " number"));
    writeLog("First number entered: " + chalk.magenta(num1));
    if (isNaN(num1)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    const num2 = Number(await question("Enter " + chalk.green("second") + " number"));
    writeLog("Second number entered: " + chalk.magenta(num2));
    if (isNaN(num2)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    console.log("Result: " + chalk.green(num1 - num2));
    console.log();
    await question(chalk.gray("Press ENTER to continue"));
}

async function calcMul() {
    const num1 = Number(await question("Enter " + chalk.green("first") + " number"));
    writeLog("First number entered: " + chalk.magenta(num1));
    if (isNaN(num1)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    const num2 = Number(await question("Enter " + chalk.green("second") + " number"));
    writeLog("Second number entered: " + chalk.magenta(num2));
    if (isNaN(num2)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    console.log("Result: " + chalk.green(num1 * num2));
    console.log();
    await question(chalk.gray("Press ENTER to continue"));
}

async function calcDiv() {
    const num1 = Number(await question("Enter " + chalk.green("first") + " number"));
    writeLog("First number entered: " + chalk.magenta(num1));
    if (isNaN(num1)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    const num2 = Number(await question("Enter " + chalk.green("second") + " number"));
    writeLog("Second number entered: " + chalk.magenta(num2));
    if (isNaN(num2)) {
        console.log("Invalid number");
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    }

    console.log("Result: " + chalk.green(num1 / num2));
    console.log();
    await question(chalk.gray("Press ENTER to continue"));
}

//Log
const logFile = 'log.txt';
let logging = true;
function writeLog(message) {
    if (logging) {
        fs.appendFileSync(logFile, '\n' + message);
    }
}

async function logLoop() {
    let logRun = true;
    while (logRun) {
        if(await log() === "exit") {
            logRun = false;
        }
    }
}

async function log() {
    console.clear();
    const logCommand = await question("Press " + chalk.yellow("ENTER") + " to view log " + chalk.gray("('toggle' to disable/enable logging, 'exit' to exit)"));
    writeLog("Log " + chalk.yellow("command entered: ") + chalk.magenta(logCommand));
    console.clear();
    switch (logCommand) {
        case "exit":
            writeLog(chalk.red("Log viewer exited"));
            return "exit";
        
        case "":
            writeLog(chalk.cyan("Log file viewed"));
            console.clear();
            console.log(chalk.grey("Log file contents:"));
            if (!logging) {
                console.log(chalk.red("Logging disabled, use 'toggle' to enable logging"));
            }
            const logContents = fs.readFileSync(logFile, 'utf-8');
            console.log(logContents);
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
        
        case "toggle":
            logging = !logging;
            fs.writeFileSync(logFile, '');
            if (logging) {
                console.log("Logging is now " + chalk.green("ON"));
                writeLog(chalk.green("Logging enabled"));
            } else {
                console.log("Logging is now " + chalk.red("OFF"));
                writeLog(chalk.red("Logging disabled"));
            }
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;

        default:
            console.log("invalid log command");
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }
}

//Wordle
async function wordleLoop() {
    let wordleRun = true;
    while (wordleRun) {
        if(await wordle() === "exit") {
            wordleRun = false;
        }
    }
}

async function wordle() {
    console.clear();
    const wordleCommand = await question("Press " + chalk.yellow("ENTER") + " to start wordle " + chalk.grey("('rules' for rules, 'exit' to exit)"));
    writeLog("Wordle " + chalk.yellow("command entered: ") + chalk.magenta(wordleCommand));
    console.clear();

    switch (wordleCommand) {
        case "exit":
            writeLog(chalk.red("Wordle exited"));
            return "exit";

        case "":
            writeLog(chalk.green("Wordle game started"));
            await wordleRun();
            break;

        case "rules":
            writeLog(chalk.blue("Wordle rules shown"));
            console.log(chalk.bold("Wordle rules:"));
            console.log(chalk.bold("1.") + " You have " + chalk.yellow("6 attempts") + " to guess a " + chalk.yellow("5-letter word"));
            console.log(chalk.bold("2.") + " After each guess, you'll get " + chalk.bold("color-coded feedback:"));
            console.log(`   -${chalk.bgGreen.black(" GREEN ")} - Letter is ` + chalk.green("correct") + ` and ` + chalk.green("in right position"));
            console.log(`   -${chalk.bgYellow.black(" YELLOW ")} - Letter is in the word but ` + chalk.yellow("wrong position"));
            console.log(`   -${chalk.bgGray.black(" GRAY ")} - Letter is ` + chalk.red("not in the word"));
            console.log(chalk.bold("3.") + " All words are " + chalk.underline("lowercase"));
            console.log(chalk.bold("4.") + " Only " + chalk.bold("English") + " letters are allowed (no numbers or symbols)");
            console.log(chalk.bold("5.") + " Letters " + chalk.red("do not repeat") + " in a word");
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;

        default:
            console.log(chalk.red("Invalid command!"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }
}

async function wordleRun() {
    console.clear();
    const words = ["about", "alert", "beach", "brain", "carry", "chair", "dance", "dream", "earth", "enter", "flame", "flour", "grace", "grade", "happy", "heart", "house", "index", "juice", "knife", "laugh", "learn", "light", "logic", "magic", "major", "metal", "music", "north", "paint", "peace", "phone", "pilot", "plant", "price", "print", "quiet", "radio", "ready", "right", "river", "round", "scene", "scope", "shape", "share", "sharp", "shine", "sleep", "smile", "smoke", "sound", "space", "spare", "speak", "speed", "spice", "spine", "sport", "stack", "stage", "stake", "stand", "start", "state", "steam", "steel", "stick", "still", "stone", "store", "story", "style", "sweet", "table", "taste", "theme", "think", "tiger", "timer", "toast", "track", "train", "trust", "unite", "value", "voice", "watch", "water", "wheel", "white", "whole", "world", "write", "young", "break", "bread", "brown", "clean", "clear", "clock", "cloud", "crown"];
    const targetWord = words[Math.floor(Math.random() * words.length)];
    writeLog("Wordle game started with target word: " + chalk.yellow(targetWord));
    let attempts = 6;
    let won = false;
    let guessedWords = [];
    stopWatch("start");
    while (attempts > 0 && !won) {
        console.clear();
        console.log("Attempts remaining: " + attempts);
        console.log();
        guessedWords.forEach(word => wordlePrint(word, targetWord));
        
        const temp = await question("Enter you 5-letter guess");

        const guessedWord = temp.toLowerCase();
        if (guessedWord === targetWord) {
            console.clear();
            won = true;
            guessedWords.push(guessedWord);
            guessedWords.forEach(word => wordlePrint(word, targetWord));
            writeLog(chalk.green("Wordle won"));
            console.log("Congratulations! You guessed the word!");
            console.log("Time taken:" + await stopWatch("stop") + " seconds");    
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            return;
        }

        writeLog("Wordle " + chalk.yellow("guess entered: ") + chalk.magenta(guessedWord));
        if (guessedWord.length !== 5 || !/^[a-zA-Z]+$/.test(guessedWord)) {
            console.log("Invalid word, must be 5 letters");
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            continue;
        }

        guessedWords.push(guessedWord);
        attempts--;
    }

    console.clear();
    if (!won) {
        writeLog(chalk.red("Wordle lost"));
        stopWatch("stop");
        console.log("Out of attempts! The word was: " + targetWord.toUpperCase());
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
    }

}

async function wordlePrint(guessedWord, targetWord) {
    for (let i = 0; i < guessedWord.length; i++) {
        if (guessedWord[i] === targetWord[i]) {
            process.stdout.write(chalk.bgGreen.black(guessedWord[i].toUpperCase()));
        } else if (targetWord.includes(guessedWord[i])) {
            process.stdout.write(chalk.bgYellow.black(guessedWord[i].toUpperCase()));
        } else {
            process.stdout.write(chalk.bgGray.black(guessedWord[i].toUpperCase()));
        }
    }
    process.stdout.write('\n');
}

//Rock paper scissors
async function rpsLoop() {
    let rpsRun = true;
    while (rpsRun) {
        if(await rps() === "exit") {
            rpsRun = false;
        }
    }
}

async function rps() {
    console.clear();
    const rpsCommand = await question("Press " + chalk.yellow("ENTER") + " to start " + chalk.grey("('exit' to exit)"));
    writeLog("Rock paper scissors " + chalk.yellow("command entered: ") + chalk.magenta(rpsCommand));
    console.clear();

    switch (rpsCommand) {
        case "exit":
            writeLog(chalk.red("Rock paper scissors exited"));
            return "exit";

        case "":
            writeLog(chalk.green("Rock paper scissors game started"));
            await rpsGame();
            break;

        default:
            console.log(chalk.red("Invalid command!"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }
}

async function rpsGame() {
    console.log()
    const guess = await question("Enter your pick ('" + chalk.magenta("rock") + "', '" + chalk.magenta("paper") + "', '" + chalk.magenta("scissors") + "')");
    writeLog("Rock paper scissors " + chalk.yellow("pick entered: ") + chalk.magenta(guess));
    if (guess != "rock" && guess != "paper" && guess != "scissors") {
        console.clear();
        console.log("Invalid pick lil bro " + chalk.red("💔"));
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
        return;
    } else {
        const options = ["rock", "paper", "scissors"];
        const computerPick = options[Math.floor(Math.random() * options.length)];
        console.clear();
        console.log("Your pick: " + chalk.magenta(guess));
        console.log("Bot pick: " + chalk.magenta(computerPick));
        if (guess === computerPick) {
            console.log(chalk.yellow("It's a tie"));
            writeLog("Rock paper scissors result: " + chalk.yellow("Tie"));
        } else if (
            (guess === "rock" && computerPick === "scissors") ||
            (guess === "paper" && computerPick === "rock") ||
            (guess === "scissors" && computerPick === "paper")
        ) {
            console.log(chalk.green("You win"));
            writeLog("Rock paper scissors result: " + chalk.green("User win"));
        } else {
            console.log(chalk.red("You lose"));
            writeLog("Rock paper scissors result: " + chalk.red("Bot win"));
        }
        console.log();
        await question(chalk.gray("Press ENTER to continue"));
    }
}

//Timer
async function timerloop() {
    let timerLoop = true;
    while (timerLoop) {
        const command = await timer();
        if (command === "exit") {
            timerLoop = false;
        }
    }
}

async function timer() {
    console.clear();
    const command = await question("Enter countdown time in seconds " + chalk.grey("('exit' to exit)"));
    writeLog("Timer " + chalk.yellow("command entered: ") + chalk.magenta(command));
    console.clear();

    switch (command) {
        case "exit":
            writeLog(chalk.red("Timer exited"));
            return "exit";
        
        default:
            if (isNaN(Number(command)) || Number(command) < 0) {
                console.log("Invalid time");
                console.log();
                await question(chalk.gray("Press ENTER to continue"));
                return;
            } else {
                await runCountdown(Number(command));
                await question(chalk.gray("Press ENTER to continue"));
                return;
            }
    }
}

async function runCountdown(countdownTime) {
    await question("Press " + chalk.yellow("ENTER") + " to start the countdown");
    return new Promise((resolve) => {
        writeLog(chalk.yellow("Timer started") + " for " + chalk.magenta(countdownTime) + " s");
        const timer = setInterval(() => {
            console.log();
            console.clear();
            if (countdownTime < 0) {
                clearInterval(timer);
                console.clear();
                console.log("Time's up!");
                console.log();
                writeLog(chalk.yellow("Timer ended"));
                resolve();
                return;
            }
            if (countdownTime > 30) {
                console.log("Time remaining: " + chalk.green(countdownTime) + " s")
            } else if (countdownTime > 10) {
                console.log("Time remaining: " + chalk.yellow(countdownTime) + " s")
            } else {
                console.log("Time remaining: " + chalk.red(countdownTime) + " s")
            }
            countdownTime--;
        }, 1000);
    });
}

//Dice roll
async function diceLoop() {
    let diceRun = true;
    while (diceRun) {
        if (await dice() === "exit") {
            diceRun = false;
        }
    }
}

async function dice() {
    console.clear();
    const command = await question("Press " + chalk.yellow("ENTER") + " to roll the dice " + chalk.gray("('exit' to exit)"));
    writeLog("Dice " + chalk.yellow("command entered: ") + chalk.magenta(command));
    console.clear();

    switch (command) {
        case "":
            const roll = Math.floor(Math.random() * 6) + 1;
            writeLog("Dice rolled: " + chalk.yellow(roll));
            console.log("You rolled a " + chalk.yellow(roll));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;

        case "exit":
            writeLog(chalk.red("Dice exited"));
            return "exit";

        default:
            console.log(chalk.red("Invalid command!"));
            console.log();
            await question(chalk.gray("Press ENTER to continue"));
            break;
    }
}

//Main
fs.writeFileSync(logFile, '');
while (true) {
    await runCommand();
}