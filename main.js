//DEVELOPER: Xamarys Liranzo, IS117-003, Fall 2026
//variable tracking the current quesiton
let currQuestion = 0;

let selectAns = null;
// Will track the point of each major category
let catScore = {
    tech: 0,
    engineering: 0,
    healthAnsSci: 0,
    arts: 0,
    business: 0,
    arch: 0,
    socialSceicne: 0
};

/*This is a large array of the questions I made up in order to 
determine what someones major could be based on the answers they choose 
for each question. I made up the questions and the scoring but used Google
and other sources in order to determine what type of layout to go with 
in order to get this portion of the quiz working and make all the logic
make sense */
let quizQuestions = [
    {
        question: "On your free time, what do you catch yourself doing?",
        answer: [
            {
                text: "crafting / building things",
                points: {
                    arch: 4,
                    arts: 4,
                    engineering: 3
                }
            },
            {
                text: "On my device finding new things to mess around with",
                points: {
                    tech: 4,
                    engineering: 2
                }
            },
            {
                text: "Excercising and enjoying nature",
                points: {
                    healthAnsSci: 4,
                    socialSceicne: 2
                }
            },
            {
                text: "Doing taxes / checking expenses",
                points: {
                    business: 4
                }
            }
        ]
    },
    {
        question: "What subject do you say you enjoy the most?",
        answer: [
            {
                text: "Art class",
                points: {
                    arch: 4,
                    arts: 4
                }
            },
            {
                text: "Science class",
                points: {
                    tech: 3,
                    engineering: 2,
                    healthAnsSci: 4
                }
            },
            {
                text: "STEM class",
                points: {
                    tech: 4,
                    engineering: 4,
                    arch: 3,
                    business: 2
                }
            },
            {
                text: "American History / Economics",
                points: {
                    business: 4,
                    socialSceicne: 3
                }
            }
        ]
    },
    {
        question: "Would you say you view life emotionally, logically, or in between",
        answer: [
            {
                text: "Emotionally",
                points: {
                    arts: 3,
                    socialSceicne: 4
                }
            },
            {
                text: "Logically",
                points: {
                    tech: 4,
                    engineering: 4
                }
            },
            {
                text: "In Between",
                points: {
                    arch: 4,
                    business: 3,
                    healthAnsSci: 3
                }
            }
        ]
    },
    {
        question: "Are you a hands on worker or a stationary worker?",
        answer: [
            {
                text: "Hands On",
                points: {
                    arch: 4,
                    arts: 4,
                    engineering: 4
                }
            },
            {
                text: "Stationary",
                points: {
                    tech: 4
                }
            },
            {
                text: "Both",
                points: {
                    healthAnsSci: 4,
                    socialSceicne: 3,
                    business: 3
                }
            }
        ]
    },
    {
        question: "Do you perfer Math or English more?",
        answer: [
            {
                text: "Math",
                points: {
                    arch: 3,
                    tech: 3,
                    engineering: 4,
                    business: 2,
                    healthAnsSci: 2
                }
            },
            {
                text: "English",
                points: {
                    arts: 4,
                    socialSceicne: 3
                }
            }
        ]
    },
    {
        question: "Do you like being challenged on a regular basis?",
        answer: [
            {
                text: "Yes!",
                points: {
                    arch: 3,
                    tech: 4,
                    engineering: 4
                }
            },
            {
                text: "Absolutely Not",
                points: {
                    business: 4,
                    socialSceicne: 4
                }
            },
            {
                text: "Too an extent",
                points: {
                    arts: 4
                }
            },
            {
                text: "Not sure",
                points: {
                    healthAnsSci: 4
                }
            }
        ]
    },
    {
        question: "What is you favorite color?",
        answer: [
            {
                text: "Red",
                points: {
                    arch: 4,
                    arts: 4
                }
            },
            {
                text: "Yellow",
                points: {
                    healthAnsSci: 4,
                    socialSceicne: 3
                }
            },
            {
                text: "Black",
                points: {
                    engineering: 4
                }
            },
            {
                text: "Blue",
                points: {
                    tech: 4,
                    business: 3
                }
            }
        ]
    },
    {
        question: "Do you work well under pressure?",
        answer: [
            {
                text: "Yes",
                points: {
                    arch: 4,
                    socialSceicne: 3,
                    engineering: 4,
                    healthAnsSci: 3
                }
            },
            {
                text: "No",
                points: {
                    business: 3,
                    arts: 3
                }
            },
            {
                text: "Sometimes",
                points: {
                    tech: 4
                }
            }
        ]
    },
    {
        question: "How comfortable are you with traveling? On a scale of 1 - 5 (5 being the most)",
        answer: [
            {
                text: "1",
                points: {
                    tech: 4
                }
            },
            {
                text: "2",
                points: {
                    arts: 5,
                    arch: 4
                }
            },
            {
                text: "3",
                points: {
                    healthAnsSci: 4,
                    socialSceicne: 5
                }
            },
            {
                text: "4",
                points: {
                    engineering: 5
                }
            },
            {
                text: "5",
                points: {
                    business: 5
                }
            }
        ]
    },
    {
        question: "If going, how long are you willing to go to school?",
        answer: [
            {
                text: "0 - 6 months",
                points: {
                    arts: 4,
                    tech: 2
                }
            },
            {
                text: "1 - 2 years",
                points: {
                    tech: 1
                }
            },
            {
                text: "4 years",
                points: {
                    engineering: 4,
                    tech: 4,
                    business: 4,
                    socialSceicne: 4
                }
            },
            {
                text: "4 years +",
                points: {
                    healthAnsSci: 4,
                    arch: 4
                }
            }
        ]
    }
];

/*I searched up how to do this since my javascript skills are very low.
But what this whole portion of code does is it helps with the logic of my
quiz. It helps me display my quiz to the user, as wel as takes my array and poting
logic and help me calculate which major has the most points at the 
end of the users session with the quiz. */

let questionElement = document.getElementById("question");
let answerButtons = document.getElementById("answer-buttons");
let nextButton = document.getElementById("next");

/*This is what starts the quiz and also hanles all the logic for 
my quiz. I will be explaing the code in my own words to show I know 
what is going on.*/
function startQuiz() {

    //This varibale is in chrag of geting and storing the current question that the user is on
    let current = quizQuestions[currQuestion];
    //This portionof the code is reasignning the null value to the sleceted anser of the user
    selectedAnswer = null;
    //this portion makes it so that the user cannot go on to the next question until and answer is selected by the user
    nextButton.disabled = true;

    //This will display the quesiton on the platform to the user
    questionElement.textContent = current.question;

    //This will clear the previsuo answer choice of the user
    answerButtons.innerHTML = "";

    //This for each loop will go through each possible answer that I listed per question
    current.answer.forEach(function (answer) {

        //This will create a button for each answer
        let button = document.createElement("button");

        //This will the create the text that will display the possible answer of each question to the user 
        button.textContent = answer.text;

        button.classList.add("answer-btn");

        //This event lisenter is there in order to allow users to be able to click on an answer
        button.addEventListener("click", function () {

            //This will remove the previous picked answer of the user.
            let buttons = answerButtons.querySelectorAll("button");

            buttons.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            //This will saved the users answer
            selectedAnswer = answer;

            //Once they pick and answer the next button will be enabled and will allow users to be able to go to the next question
            nextButton.disabled = false;

        });

        //This will add the button to the page
        answerButtons.appendChild(button);

    });

}

nextButton.addEventListener("click", function () {

    //This iwll check to make sure that the user had checked an answer
    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    //This variable will hold the points of the sleected answer that i established within the array
    let points = selectedAnswer.points;

    //Thif for loop will add the point of each answer to their respective categories
    for (let category in points) {

        catScore[category] += points[category];

    }

    //This is what moves on to the next question
    currQuestion++;

    //This conditional checks to see if there are still questions within the array
    if (currQuestion < quizQuestions.length) {

        startQuiz();

    } else {
        //If there are no more questions, then this is executed. 
        //A Completed message is shown
        questionElement.textContent = "You have completed the quiz!";

        //The answer buttons get removed
        answerButtons.innerHTML = "";

        //The next button gets removed 
        nextButton.style.display = "none";
        //This portion of code will save the scores within the localstorage 
        localStorage.setItem("quizResults", JSON.stringify(catScore));
        //This is redirect the user of the website to the results page
        window.location.href = "result.html";
    }

});


startQuiz();