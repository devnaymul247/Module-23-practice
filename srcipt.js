function makeRed(){
            document.body.style.backgroundColor ='red';
        }
        // green btn
        const makeGreen = document.getElementById('make-green');
        makeGreen.onclick = function makeBtnGreen(){
            document.body.style.backgroundColor ='green';
        }

        // gold btn
        document.getElementById('make-gold')
        .addEventListener('click', function makeGold(){
            document.body.style.backgroundColor ='gold';
        });

        // No user button 
        document.getElementById('login-btn')
        .addEventListener('click', function(){
                let userInfoEl = document.getElementById('user-info');
                userInfoEl.innerText = 'Logged In Successfully';
            });