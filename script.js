function insert(data){
    //testar no consolog para ver se tudo está funcionando
    console.log(data);
    document.querySelector('#display').value += data;
}

function clean(){
   document.querySelector('#display').value = '';
}
function back(){
    const display = document.querySelector('#display');
    display.value = display.value.slice(0, -1);
}

function rusult(){
 const display = document.querySelector('#display'); 
 try{
 display.value = eval(display.value);
 } catch{
  display.value ='error';
 }
}