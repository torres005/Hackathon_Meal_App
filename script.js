
function generatePlan(){
const budget = Number(document.getElementById('budget').value);
const diet = document.getElementById('diet').value;

let plan = {};
if(diet === 'Vegetarian'){
plan = {
breakfast:'Poha + Tea',
lunch:'Dal, Rice, Salad',
dinner:'Paneer Roti',
grocery:['Poha','Dal','Rice','Paneer','Tomato','Onion'],
subs:['Paneer → Tofu','Rice → Quinoa'],
cost:250
};
}else{
plan = {
breakfast:'Boiled Eggs + Toast',
lunch:'Chicken Rice Bowl',
dinner:'Chicken Curry + Roti',
grocery:['Eggs','Bread','Chicken','Rice','Onion','Tomato'],
subs:['Chicken → Fish','Eggs → Paneer'],
cost:350
};
}

const feasible = budget >= plan.cost
? 'Within Budget ✅'
: 'Over Budget ❌';

document.getElementById('output').innerHTML = `
<h2>Meal Plan</h2>
<b>Breakfast:</b> ${plan.breakfast}<br>
<b>Lunch:</b> ${plan.lunch}<br>
<b>Dinner:</b> ${plan.dinner}<br><br>

<b>Grocery List:</b>
<ul>${plan.grocery.map(i=>`<li>${i}</li>`).join('')}</ul>

<b>Substitutions:</b>
<ul>${plan.subs.map(i=>`<li>${i}</li>`).join('')}</ul>

<b>Estimated Cost:</b> ₹${plan.cost}<br>
<b>Budget Check:</b> ${feasible}
`;
}
