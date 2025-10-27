document.title = "Tic Tac Toe Game";
// document.h2 = "Tic Tac Toe Game";


function checkWin(){
    const cells = document.querySelectorAll('.ttt-cell');
    const kondisiMenang = [
        [0,1,2], [3,4,5], [6,7,8], // horizontal
        [0,3,6], [1,4,7], [2,5,8], //vertical
        [0,4,8], [2,4,6] //diagonal
    ];
    for (const p of kondisiMenang) {
        const [a, b, c] = p;
        if (cells[a].textContent &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent) {
            return true;
        }
    }
    return false;
}
function resetGame(){
    document.querySelectorAll('.ttt-cell').forEach(function(cell){
        cell.textContent = '';
        turn = 'O';
    });
}

document.addEventListener('DOMContentLoaded', function () {
  let turn = 'O';
  

  document.getElementById('ttt-reset-btn').addEventListener('click', function(){
    resetGame();
    turn = 'O';
  });

 
  document.addEventListener('click', function (e) {
    const cell = e.target.closest('.ttt-cell');
    if (!cell) return;                  
    if (cell.textContent.trim() !== '') return; 

    // console.log('turn:', turn);

    cell.textContent = turn;
    
    setTimeout(() => {
        if (checkWin()){
            alert('winner : ' + turn);
            resetGame();
        }
        turn = (turn === 'O') ? 'X' : 'O';

    }, 0);
    
    
  });
});

// document('.ttt-cell').forEach(function(cell) {
//   cell.addEventListener('click', function () {
//     if (this.textContent.trim() !== '') return; // ignore if already filled
//     this.textContent = turn;
//     turn = (turn === 'O') ? 'X' : 'O';
//   });
// });
