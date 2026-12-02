//DEVELOPER: Xamarys Liranzo, IS117-003, Fall 2026

/*So, I used AI to help me with the logic of displaying the 
results on the results webpage. I had no idea how to go about 
doing it, but after looking it over, I was able to understand 
how everything came together and I'm goin to explain it in my 
own words to show I understand what was given to me.*/

//this poriton of code will take the scores from the quiz page
//the user took and store it in results. 
let results = JSON.parse(localStorage.getItem("quizResults"));

//This portion of code will grab the HTML element in the results 
//file and will hold it in majorElement. 
let majorElement = document.getElementById("recommendedMajor");

//This portion will take the names of the cateogry of 
//majors i created and will convert them into names that are 
//more presentable for the user to be able to read.
let majorNames = {
    tech: "Technology",
    engineering: "Engineering",
    healthAnsSci: "Health and Sciences",
    arts: "Arts",
    business: "Business",
    arch: "Architecture",
    socialSceicne: "Social Sciences"
};

//This if statment will check to see if the results of the quiz were saved
if (results !== null) {

    //The highest score will then be calculated and sotred within the highestScore variable
    let highestScore = Math.max(...Object.values(results));

    //This will find the category with the highest scoree
    let recommendedMajor = Object.keys(results).find(function (category) {
        return results[category] === highestScore;
    });

    //This poriton will displayed the users recommended major on the 
    //results page 
    majorElement.textContent = "Your recommended major is: " + majorNames[recommendedMajor];

} else {

    //this else ststament is here just in case there were no saved resuts of the quiz
    majorElement.textContent = "No quiz results found. Please take the quiz first.";

}
