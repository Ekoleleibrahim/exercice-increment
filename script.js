(function() {

    var btns = document.querySelectorAll('.btn'),
        numberDisplay = document.getElementById('display-increment');
    var counter = 0;


    btns.forEach(function(item) {
        
        item.addEventListener('click', function() {

            var idBtns = item.getAttribute('id');
            

            if (idBtns == 'decrement') {
                counter--;
                numberDisplay.innerHTML = counter;

                if (counter < 0) {
                    counter = 0;
                    numberDisplay.innerHTML = counter;
                }
            } 

            else if (idBtns == 'reset') {
                counter = 0;
                numberDisplay.innerHTML = counter;
            }

            else if (idBtns == 'increment') {
                counter++;
                numberDisplay.innerHTML = counter;
            }
            

        }, false);
    });
        
    
}) ();