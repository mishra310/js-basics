function passwordSyetem() {
    
    let password = "admin123"

    return function (input){

        if (input === password )
            console.log("Access Granted");
            else
                console.log("Wrong Password");
                
    };

}

let check = passwordSyetem();

check("admin123")
check("hello")
