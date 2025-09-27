const login=()=>{
    const userInputName= username.value
    const userInputPassword= password.value
    if(userInputName&&userInputPassword){
        //store username to local storage
        //localStorage.setItem("user",userInputName)
        //rediect to dashboard
        window.location= "menu.html"
    }
    else{
        alert("please input valid data")
    }
}
