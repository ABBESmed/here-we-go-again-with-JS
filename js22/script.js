const registerUser = (email) => {
    return new Promise((resolve, reject) => {
        const existingEmails = ["test@gmail.com" , "admin@gmail.com"];
        if(existingEmails.includes(email)){
            reject("Email aleardy exist!");
        }else{
            resolve("You are in.");
        }
    })
}


registerUser("mohammed@gmail.com").then((message) => {
    console.log(message);
}).catch((error) => {
    console.log(error);
});


new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log(1);
        resolve();
    }, 1000);
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(2);
            resolve();
        }, 1000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(3);
            resolve();
        }, 1000);
    });
})
.then(() => {
    setTimeout(() => {
        console.log(4);
    }, 1000);
});
