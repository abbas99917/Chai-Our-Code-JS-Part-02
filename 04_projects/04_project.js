    let  randomNumber = parseInt(Math.random() * 100 + 1)


    const userInput = document.querySelector("#guessField")
    const submit = document.querySelector("#subt")
    const guessesSlot = document.querySelector(".guesses")
    const result = document.querySelector(".lastResult")
    const lowerHi = document.querySelector(".lowerHi")
    const startOver = document.querySelector(".resultParas")


    const p = document.createElement("p")

    let prevGuesses = []
    let numGuess = 1

    let playGame = true

    if(playGame){
        submit.addEventListener("click", function(e){
            e.preventDefault()
         const guess =    parseInt(userInput.value)
         console.log(guess)
         validateGuess(guess)

        })
    }

    function validateGuess(guess){
        if(isNaN(guess)){
            alert("Please guess a valid number")
        }else if(guess < 1){
            alert("Please enter a number more then 1")
        }else if(guess > 100){
            alert("Please enter a number less then 100")
        }else{
            prevGuesses.push(guess)
            displayGuess(guess)
            checkGuess(guess)
            if(numGuess === 11 ){
                displayMessage(`Game over.Random number was ${randomNumber}`)
                endGame();

            }
        }
    }

    function checkGuess(guess){
        if(guess === randomNumber){
            displayMessage("you guessed it right")
            endGame()
        }else if(guess < randomNumber){
            displayMessage("number is tooo low")
        }else if(guess > randomNumber){
            displayMessage("number is too hight")
        }
        
    }

    function displayGuess(guess){
        userInput.value = ""    
        guessesSlot.innerHTML += `${guess} ,`
        numGuess++;
        result.innerHTML = `${11 - numGuess}`
    }

    function displayMessage(message){
        lowerHi.innerHTML = `<h2>${message}</h2>`
    }

    function endGame(){
        userInput.value = ""
        userInput.setAttribute("disabled", '')
        p.classList.add("button")
        p.innerHTML = `<h2 id="newGame">Start New Game</h2>`
        startOver.appendChild(p)
        playGame = false;
        newGame()

    }

    function newGame(){
        const newGameButton = document.querySelector("#newGame")
        newGameButton.addEventListener("click", function(e){
            randomNumber =  parseInt(Math.random() * 100 + 1)
            prevGuesses = []
            numGuess = 1
            guessesSlot.innerHTML = ""
            result.innerHTML = `${11 - numGuess}`
            userInput.removeAttribute("disabled")
            startOver.removeChild(p)
            playGame =  true;
        })
    }