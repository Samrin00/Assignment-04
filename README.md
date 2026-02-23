
                                  (ANSWERS OF THE QUESTIONS)

          

1. Difference between getElementById, getElementsByClassName, querySelector, querySelectorAll

   getElementById = selects one element by id.

   getElementsByClassName = selects many elements by class.

   querySelector = selects first element using CSS selector.
 
   querySelectorAll = selects all elements using CSS selector.




2. How do you create and insert a new element into the DOM?

   Steps:

    1.Create element
    2.Add text
    3.Insert into page

const div = document.createElement("div");
div.textContent = "New Job Card";
document.body.appendChild(div);




3. What is Event Bubbling?

   Event bubbling means an event starts from the clicked element and goes up to parent elements.

   Example :
     button → div → body → document





4. What is Event Delegation? Why useful?

   Event delegation = add one event listener to a parent instead of many children.

   Parent detects clicked child using event.target.

   Useful because:

     1.fewer listeners
     2.works for new elements
     3.cleaner code




5. Difference between preventDefault() and stopPropagation()

   preventDefault() = stops browser default action

   stopPropagation() = stops event bubbling




