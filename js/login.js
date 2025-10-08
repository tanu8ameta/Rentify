function handleEyePassword(elem){
    const input = document.querySelector('#input_password');
    if(elem.classList.contains('fa-eye')){
        elem.classList.remove('fa-eye');
        input.type = 'password';
        elem.classList.add('fa-eye-slash');
    }
    else{
        elem.classList.add('fa-eye');
        input.type = 'text';
        elem.classList.remove('fa-eye-slash');
    }
    
}