let recipesSection = document.querySelector(".recipes");
let search = document.getElementById("search");
function getRecipes(url="https://dummyjson.com/recipes"){
    let xhr = new XMLHttpRequest();
    xhr.open("GET",url,true)
    xhr.onload=function(){
        if(xhr.status==200){
          let data = JSON.parse(xhr.responseText);
            displayRecipes(data.recipes);
        }
    }
    xhr.send();
}
function displayRecipes(recipes){
    recipesSection.innerHTML="";
    recipes.forEach((recipe)=>{
        recipesSection.innerHTML += `
        <div class="recipe">
     <img 
            src="${recipe.image}"
            alt="${recipe.name}">
            <div class="recipe-info">
                <h2>
                    ${recipe.name}
                </h2>
                <p class="description">
                <b>Ingredients:</b>
                ${recipe.ingredients.join(", ")}
                </p>
                <button onclick="getRecipeDetails(${recipe.id})">
                See Recipe >
                </button>
                <div class="info" id="info-${recipe.id}">
                </div>
            </div>
        </div>
        `
    });
}
function getRecipeDetails(id){
    let xhr = new XMLHttpRequest();
    xhr.open(
        "GET",
        `https://dummyjson.com/recipes/${id}`,
        true
    );
    xhr.onload=function(){
        if(xhr.status==200){
            let recipe = JSON.parse(xhr.responseText);
            let info = document.getElementById(`info-${id}`);
            info.style.display="block";
            info.innerHTML=`
            <p class="description">
            <b>Instructions:</b><br>
            ${recipe.instructions.join("<br>")}
            </p>
            <p class="description">
            <b>Cooking Time:</b>
            ${recipe.cookTimeMinutes} minutes
            </p>
            <p class="description">
            <b>Calories:</b>
            ${recipe.caloriesPerServing}
            </p>
            `
        }
    }
    xhr.send();
}
getRecipes();
let timer;
search.addEventListener("input",function(){
    clearTimeout(timer);
    let value=this.value.trim();
    timer=setTimeout(()=>{
        if(value==""){
            getRecipes();
        }
        else{
            getRecipes(
            `https://dummyjson.com/recipes/search?q=${value}`
            );
        }
        },500);
});